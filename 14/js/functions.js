/* eslint-disable no-unused-vars */

function stringLengthCheck(string, maxLength) {
  return string.length <= maxLength;
}

function stringPalindromeCheck(string) {
  const lowerString = string.toLowerCase();
  const cleanString = lowerString.replaceAll(' ', '');
  const reversedString = cleanString.split('').reverse().join('');
  return cleanString === reversedString;
}

function extractDigits(value){
  const stringValue = String(value);
  const digitsOnly = stringValue.replace(/\D/g, '');
  if (digitsOnly === '') {
    return NaN;
  }
  return Number(digitsOnly);
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(':');
  return Number(hours) * 60 + Number(minutes);
}

function isMeetingWithinWorkDay(workStart, workEnd, meetingStart, meetingDuration) {
  const workStartMin = timeToMinutes(workStart);
  const workEndMin = timeToMinutes(workEnd);
  const meetingStartMin = timeToMinutes(meetingStart);
  const meetingEndMin = meetingStartMin + meetingDuration;
  return meetingStartMin >= workStartMin && meetingEndMin <= workEndMin;
}
