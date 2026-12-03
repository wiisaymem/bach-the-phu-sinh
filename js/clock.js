// Original client: createDefaultChar L2153, actionPointsForAge L2009,
// getPeriodLabel L2563 and window.nextTurn; audited 2026-12-03 in PARITY.md.
// This is clock parity only. Annual subsystems remain explicitly legacy (6B).
export const CLOCK_VERSION=1;
export const actionPointsForAge=age=>age>14?2:1;
export function getPeriodLabel(age,step){if(age<14)return 'Trọn Năm';return step<2?'Nửa Đầu Năm (Xuân – Hạ)':'Nửa Cuối Năm (Thu – Đông)';}
export function initClock(s){s.clockVersion=CLOCK_VERSION;s.age=4;s.year=1;s.stepInYear=0;s.lifetimeTurns=16;s.periodIndex=0;s.ap=actionPointsForAge(s.age);return s;}
export function validClock(s){return !!s&&s.clockVersion===CLOCK_VERSION&&Number.isInteger(s.age)&&s.age>=4&&s.age<=110&&[0,2].includes(s.stepInYear)&&Number.isInteger(s.lifetimeTurns)&&s.lifetimeTurns===s.age*4+s.stepInYear&&Number.isInteger(s.periodIndex)&&s.periodIndex>=0;}
export function tickClock(s,onQuarter=()=>{}){if(!validClock(s))throw Error('Bản lưu chưa hỗ trợ nhịp quý; chọn Đời mới.');const quartersPerClick=s.age<14?4:2;for(let q=0;q<quartersPerClick;q++){let enteredNewYear=false;s.stepInYear++;if(s.stepInYear>=4){s.age++;s.year++;s.stepInYear=0;enteredNewYear=true;}s.lifetimeTurns++;onQuarter(s,enteredNewYear);}s.periodIndex++;s.ap=actionPointsForAge(s.age);return quartersPerClick;}
export function inheritClock(fresh,old){fresh.stepInYear=old.stepInYear;fresh.lifetimeTurns=fresh.age*4+fresh.stepInYear;fresh.periodIndex=0;fresh.ap=actionPointsForAge(fresh.age);return fresh;}
