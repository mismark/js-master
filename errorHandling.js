try {
  throw new Error("Error happened");
} catch (e) {
  console.log(e.message);
}