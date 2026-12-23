import test from "node:test";
import assert from "node:assert/strict";
import { schedule } from "./mobile/alarms.mjs";
import { alarmIssue } from "./src/reminders.js";

const android = { OS: "android", Version: 34 };
const plan = {
  ask: true,
  events: [{ date: "2099-01-01", title: "Kỷ niệm" }],
};
const granted = { status: "granted", granted: true };
const blocked = { status: "denied", granted: false, canAskAgain: false };
function device(options = {}) {
  const calls = [];
  const api = {
    SchedulableTriggerInputTypes: { DATE: "date" },
    async getNotificationChannelAsync() {
      return null;
    },
    AndroidImportance: { DEFAULT: 5, NONE: 2 },
    IosAuthorizationStatus: { PROVISIONAL: 3 },
    async setNotificationChannelAsync(id, settings) {
      calls.push(id);
      return settings;
    },
    async getPermissionsAsync() {
      calls.push("check");
      return granted;
    },
    async requestPermissionsAsync() {
      calls.push("ask");
      return granted;
    },
    async getAllScheduledNotificationsAsync() {
      return [];
    },
    async scheduleNotificationAsync(request) {
      calls.push(request);
      return "new";
    },
    async cancelScheduledNotificationAsync(id) {
      calls.push("cancel " + id);
    },
    ...options,
  };
  return {
    calls,
    run: (data = plan, platform = android) => schedule(data, api, platform),
  };
}

test("Android 13+ tạo kênh trước khi xin quyền, đặt chuông tại máy lúc 7 giờ", async () => {
  const d = device({
    getPermissionsAsync: async () => ({
      status: "undetermined",
      canAskAgain: true,
    }),
  });
  assert.deepEqual(await d.run(), { ok: true });
  const [channel, ask, request] = d.calls;
  assert.equal(channel, "lich-viet");
  assert.equal(ask, "ask");
  assert.equal(request.trigger.channelId, channel);
  assert.equal(request.trigger.type, "date");
  assert.equal(request.trigger.date.getHours(), 7);
  assert.equal(request.content.body, "Kỷ niệm");
});

test("Quyền bị chặn hoặc Android cũ không hiện hộp thoại thì hướng dẫn mở cài đặt Expo Go", async () => {
  for (const Version of [31, 34]) {
    const d = device({
      getPermissionsAsync: async () => ({
        ...blocked,
        canAskAgain: Version === 31,
      }),
    });
    const r = await d.run(plan, { ...android, Version });
    assert.equal(r.reason, "blocked");
    assert.deepEqual(d.calls, ["lich-viet"]);
    assert.match(alarmIssue({ ...r, expoGo: true }), /Expo Go/);
    assert.doesNotMatch(alarmIssue(r), /Expo Go/);
  }
});
test("Không xin quyền khi đồng bộ nền, phân biệt tắt kênh với tắt toàn bộ thông báo", async () => {
  const d = device({
    getPermissionsAsync: async () => ({ ...blocked, canAskAgain: true }),
  });
  assert.equal((await d.run({ ...plan, ask: false })).reason, "blocked");
  assert.ok(!d.calls.includes("ask"));
  const muted = device({
    setNotificationChannelAsync: async () => ({ importance: 2 }),
  });
  assert.equal((await muted.run()).reason, "muted");
});
test("Lỗi đặt lịch không báo nhầm thiếu quyền và dọn các chuông vừa tạo", async () => {
  let count = 0;
  const d = device({
    getAllScheduledNotificationsAsync: async () => [
      {
        identifier: "old",
        content: { data: { calendarReminder: "2099-01-10-Sự kiện khác" } },
      },
    ],
    async scheduleNotificationAsync() {
      if (count++ === 0) return "first";
      throw Object.assign(Error("sensitive"), { code: "ERR_SCHEDULE" });
    },
  });
  const r = await d.run({
    ...plan,
    events: [...plan.events, { date: "2099-01-02", title: "Lễ" }],
  });
  assert.equal(r.reason, "schedule");
  assert.match(alarmIssue(r), /ERR_SCHEDULE/);
  assert.doesNotMatch(alarmIssue(r), /sensitive|quyền/);
  assert.equal(d.calls.at(-1), "cancel first");
  assert.ok(!d.calls.includes("cancel old"));
});
test("Lịch có sẵn không đặt trùng và chỉ xóa thông báo của Lịch Việt", async () => {
  const existing = [
    {
      identifier: "mine",
      content: { data: { calendarReminder: "2099-01-01-Kỷ niệm" } },
    },
    { identifier: "other", content: {} },
  ];
  const d = device({ getAllScheduledNotificationsAsync: async () => existing });
  assert.equal((await d.run()).ok, true);
  assert.deepEqual(d.calls, ["lich-viet", "check"]);
  assert.equal((await d.run({ events: [], ask: false })).ok, true);
  assert.deepEqual(d.calls, ["lich-viet", "check", "cancel mine"]);
});
test("iOS có quyền tạm thời đặt được chuông sự kiện, không tạo kênh Android", async () => {
  const d = device({
    getPermissionsAsync: async () => ({ status: "denied", ios: { status: 3 } }),
  });
  assert.equal((await d.run(plan, { OS: "ios" })).ok, true);
  assert.equal(d.calls.length, 1);
  assert.deepEqual(d.calls[0].trigger, {
    type: "date",
    date: new Date("2099-01-01T07:00:00"),
  });
});

const channelError = async () => {
  throw Object.assign(Error("Expo Go"), { code: "ERR_UNEXPECTED" });
};

test("Khi Expo báo ERR_UNEXPECTED, vẫn xin quyền và đặt lịch qua kênh mặc định", async () => {
  for (const getNotificationChannelAsync of [async () => null, channelError]) {
    const d = device({
      getNotificationChannelAsync,
      setNotificationChannelAsync: channelError,
      getPermissionsAsync: async () => ({
        status: "undetermined",
        canAskAgain: true,
      }),
    });
    assert.deepEqual(await d.run(), { ok: true });
    assert.equal(d.calls[0], "ask");
    assert.deepEqual(d.calls[1].trigger, {
      type: "date",
      date: new Date("2099-01-01T07:00:00"),
    });
  }
});

test("Không tạo lại kênh đã có và đọc lại nếu Expo lỗi sau khi tạo kênh", async () => {
  for (const existing of [true, false]) {
    let created = existing;
    const d = device({
      getNotificationChannelAsync: async () =>
        created ? { importance: 5 } : null,
      async setNotificationChannelAsync() {
        assert.equal(created, false);
        created = true;
        return channelError();
      },
    });
    assert.equal((await d.run()).ok, true);
    assert.equal(d.calls.at(-1).trigger.channelId, "lich-viet");
  }
});

test("Lỗi kênh không làm mất kiểm tra quyền, trạng thái tắt kênh hoặc lỗi đặt lịch", async () => {
  const denied = device({
    setNotificationChannelAsync: channelError,
    getPermissionsAsync: async () => blocked,
  });
  assert.equal((await denied.run()).reason, "blocked");
  assert.deepEqual(denied.calls, []);
  for (const id of [
    "lich-viet",
    "expo_notifications_fallback_notification_channel",
  ]) {
    const d = device({
      getNotificationChannelAsync: async (key) =>
        key === id ? { importance: 2 } : null,
      setNotificationChannelAsync: channelError,
    });
    const result = await d.run();
    assert.equal(result.reason, id === "lich-viet" ? "muted" : "default-muted");
    assert.deepEqual(d.calls, ["check"]);
  }
  const failed = device({
    setNotificationChannelAsync: channelError,
    scheduleNotificationAsync: channelError,
  });
  assert.deepEqual(await failed.run(), {
    ok: false,
    reason: "schedule",
    code: "ERR_UNEXPECTED",
  });
});

test("Hủy hai kiểu chuông sáng cũ kể cả khi bị chặn quyền, giữ lịch sự kiện", async () => {
  const scheduled = [
    { identifier: "a", content: { data: { calendarReminder: "morning" } } },
    {
      identifier: "b",
      content: { data: { calendarReminder: "morning-06:45" } },
    },
    {
      identifier: "c",
      content: { data: { calendarReminder: "2099-01-01-Kỷ niệm" } },
    },
    { identifier: "other", content: {} },
  ];
  const d = device({
    getAllScheduledNotificationsAsync: async () => scheduled,
    getPermissionsAsync: async () => blocked,
  });
  assert.equal((await d.run({ ...plan, ask: false })).reason, "blocked");
  assert.deepEqual(d.calls, ["cancel a", "cancel b", "lich-viet"]);
  const onlyOld = device({
    getAllScheduledNotificationsAsync: async () => scheduled.slice(0, 2),
  });
  assert.equal(
    (
      await onlyOld.run({
        ask: false,
        events: [],
        daily: true,
        dailyTime: "06:45",
      })
    ).ok,
    true,
  );
  assert.deepEqual(onlyOld.calls, ["cancel a", "cancel b"]);
});

test("Máy báo lỗi tương ứng khi tạo kênh, xin quyền, đọc hoặc hủy lịch", async () => {
  for (const [method, reason] of [
    ["setNotificationChannelAsync", "channel"],
    ["requestPermissionsAsync", "permissions"],
    ["getAllScheduledNotificationsAsync", "read"],
    ["cancelScheduledNotificationAsync", "cancel"],
  ]) {
    const d = device({
      getPermissionsAsync: async () => ({
        status: "undetermined",
        canAskAgain: true,
      }),
      getAllScheduledNotificationsAsync: async () => [
        {
          identifier: "old",
          content: { data: { calendarReminder: "2099-01-10-Sự kiện khác" } },
        },
      ],
      [method]: async () => {
        throw Error("failure");
      },
    });
    const r = await d.run();
    assert.equal(r.reason, reason);
    assert.notEqual(alarmIssue(r), alarmIssue({ reason: "blocked" }));
  }
});
