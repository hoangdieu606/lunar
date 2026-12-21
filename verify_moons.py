"""Optional cross-check. Install pysweph==2.10.3.6 and run python verify_moons.py."""
import datetime
import json
import subprocess
import swisseph as swe

script = """
import {min,max,add,lunar} from './src/calendar.js'
const starts=[]
for(let d=min;d<=max;d=add(d,1))if(lunar(d).day===1)starts.push(d)
console.log(JSON.stringify(starts))
"""
starts = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script]))
def longitude(jd, body):
    return swe.calc_ut(jd, body, swe.FLG_MOSEPH)[0][0]

def crossing(date, autumn=False):
    jd = swe.julday(date.year,date.month,date.day, -7)
    lo, hi = jd-2, jd+2
    for _ in range(38):
        mid = (lo+hi)/2
        sun = longitude(mid, swe.SUN)
        angle = sun-180 if autumn else longitude(mid, swe.MOON)-sun
        if (angle+180)%360-180 < 0:
            lo = mid
        else:
            hi = mid
    return datetime.datetime.combine(date,datetime.time()) + datetime.timedelta(days=mid-jd)

differences = []
for start in starts:
    moon = crossing(datetime.date.fromisoformat(start))
    if moon.date().isoformat()!=start:
        differences.append((start,moon.isoformat()))
    if start.startswith(('1938-09','2054-05','2072-12','2077-11','2085-10')):
        print(start,moon)
print('Autumn equinox',crossing(datetime.date(1938,9,23),True))
print(len(starts), 'new moons, differences',differences)
