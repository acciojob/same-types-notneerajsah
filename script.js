function isSameType(value1, value2) {
  if(Number.isNan(value1) && Number.isNan(value2)){
	return true;
  }else if(typeof value1==="string" && typeof value2==="string"){
	  return true;
  }else if(typeof value1==="number" && typeof value2==="number" &&
		  Number.isNan(value1) && Number.isNan(value2)){
	  return true;
  }else{
	  return false;
  }
}
 
// do not change the code below.
let value1 = prompt("Enter Start of the Range."); 
let value2 = prompt("Enter End Of the Range.");
alert(isSameType(value1, value2));
