BrowserRouter (renamed to Router)
→ Enables routing in your app
→ Keeps track of URL changes
→ Prevents full page reloads
→ Uses the browser’s history API internally

Routes
→ Container for all your <Route> elements

Route
→ Maps a URL path to a component
Example: /about → <About />

Link
→ Replaces <a> tag
→ Navigates without reloading page
→ SPA navigation (Single Page App)

-----------

React is a Single Page Application (SPA)
This means:

✔ Your entire application runs inside one HTML page
→ index.html
React does NOT create multiple HTML files like

home.html
about.html
contact.html

Instead, React controls the UI inside a single <div id="root">.

React Router works by changing components, not HTML pages.
How navigation works in React Router:

❌ NOT:
Loads a new HTML page.

✔ YES:
Changes the component inside the same page.

