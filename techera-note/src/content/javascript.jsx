const javascriptContent = {
  Introduction: (
    <>
      <p>
        JavaScript is the language of the web. It makes websites interactive
        and dynamic, running in every major browser.
      </p>
    </>
  ),
  Variables: (
    <>
      <p>
        Variables can be declared using <code>var</code>, <code>let</code>, and
        <code>const</code>.
      </p>
      <ul className="list-disc pl-6 mt-2">
        <li><b>var</b>: function-scoped</li>
        <li><b>let</b>: block-scoped, re-assignable</li>
        <li><b>const</b>: block-scoped, cannot be reassigned</li>
      </ul>
    </>
  ),
  Functions: (
    <>
      <p>Functions allow you to reuse logic:</p>
      <pre className="bg-gray-900 text-green-400 p-3 rounded mt-2">
{`function greet(name) {
  return "Hello " + name;
}

const greetArrow = (name) => "Hello " + name;`}
      </pre>
    </>
  ),
  Promises: (
    <>
      <p>Promises help manage async operations.</p>
      <pre className="bg-gray-900 text-yellow-300 p-3 rounded mt-2">
{`const fetchData = new Promise((resolve) => {
  setTimeout(() => resolve("Done"), 1000);
});

fetchData.then(console.log);`}
      </pre>
    </>
  ),
  "ES6+": (
    <>
      <p>ES6+ introduced:</p>
      <ul className="list-disc pl-6 mt-2">
        <li>Arrow functions</li>
        <li>Template literals</li>
        <li>Destructuring</li>
        <li>Modules (import/export)</li>
        <li>Async/Await</li>
      </ul>
    </>
  ),
};

export default javascriptContent;
