// AutoJs6 feedback-680 P36: ext/beautify of Ace 1.44.0 joins ") {" across the line break below, which turns the
// call "foo()" and the block after it into "foo() {", a syntax error. The plugin keeps the code and says why.
var a = true;
function foo() { return 1; }
function bar() { return 2; }
if (a) foo()
{ bar(); }
