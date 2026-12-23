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
    SchedulableTriggerInputTypes: { DATE: "date", DAILY: "daily" },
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
        content: { data: { calendarReminder: "morning-06:00" } },
      },
    ],
    async scheduleNotificationAsync() {
      if (count++ === 0) return "first";
      throw Object.assign(Error("sensitive"), { code: "ERR_SCHEDULE" });
    },
  });
  const r = await d.run({ ...plan, daily: true });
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
test("iOS có quyền tạm thời đặt được nhắc hằng ngày, không tạo kênh Android", async () => {
  const d = device({
    getPermissionsAsync: async () => ({ status: "denied", ios: { status: 3 } }),
  });
  assert.equal(
    (
      await d.run(
        { events: [], ask: true, daily: true, dailyTime: "08:15" },
        { OS: "ios" },
      )
    ).ok,
    true,
  );
  assert.equal(d.calls.length, 1);
  assert.deepEqual(d.calls[0].trigger, { type: "daily", hour: 8, minute: 15 });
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
          content: { data: { calendarReminder: "morning-06:00" } },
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
