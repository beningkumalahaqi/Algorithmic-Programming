function checkSummary(results) {
  let summaryObject = {
    pass: 0,
    fail: 0,
    skip: 0,
  }

  for(let result of results){
    if (result == "pass"){
      summaryObject.pass++
    } else if (result == "fail"){
      summaryObject.fail++
    } else {
      summaryObject.skip++
    }
  }
  
  return summaryObject;
}
