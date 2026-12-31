const member = {
  fullname : '사토 리오',
  gender : '여성',
  age : 18
};
const { fullname, gender, memo = '---'} = member;
console.log(gender, fullname, memo);