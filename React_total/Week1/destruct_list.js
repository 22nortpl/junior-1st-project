//구조 분해 할당(배열 이용)

const list = [10, 20, 30];
const [x, y, z] = list;
console.log(x, y, z);  //숫자가 맞으므로 모두 제대로 할당

const [a, b] = list;
console.log(a, b);  //앞에 2개만 할당

const [l, m, n, o] = list;
console.log(l, m, n, o);  //모두 할당하고 남는 변수는 undefined로

const [p, ,r] = list;
console.log(p, r);  //빈칸이 있기 때문에 그 칸 빼고 해당 매칭과 연결