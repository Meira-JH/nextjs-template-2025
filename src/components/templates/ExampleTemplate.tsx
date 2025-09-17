export default async function ExampleTemplate() {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts/1").then(res => res.json());

  return <div></div>;
}
