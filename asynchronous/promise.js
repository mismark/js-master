//promise is used to check something fail or success 

let promise = new Promise((solve, reject) => {
  solve("Success");
  reject("fail");
});

promise.then(res => console.log(res));