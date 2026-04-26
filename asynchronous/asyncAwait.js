async function getData() {
  let data = await Promise.resolve("Loaded");
  console.log(data);
}

getData();