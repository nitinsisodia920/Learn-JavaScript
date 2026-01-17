/* var (OLD – avoid using)

Key Points:
Function scoped (not block scoped)
Can be redeclared
Can be reassigned
Hoisted and initialized as undefined
Causes bugs → not recommended*/

//Example 

var x = 10;
var x = 20;   // allowed
x = 30;       // allowed

if (true) {
  var y = 50;
}
console.log(y); // 50 (bad behavior)



// One-line memory trick

//"var ignores blocks, allows redeclare, and causes bugs.




/* let (MODERN & SAFE)

Key Points:
Block scoped { }
Cannot be redeclared in same scope
Can be reassigned
Hoisted but not initialized (Temporal Dead Zone)*/

//Example

let a = 10;
a = 20; // allowed

if (true) {
  let b = 40;
}
console.log(b); // ❌ Error (good behavior)


// 🎯 Key line to remember (INTERVIEW)

//"let is block-scoped, so variables declared inside {} are not accessible outside."