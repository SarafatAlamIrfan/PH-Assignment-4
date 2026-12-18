###Job Application Tracker###

This is my job application tracker project. I made it with HTML, Tailwind CSS and JavaScript.

Answers to Questions
1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
getElementById gets one element by id.
getElementsByClassName gets all elements with the same class.
querySelector gets the first element that matches.
querySelectorAll gets all elements that match.
2. How do you create and insert a new element into the DOM?

I make it with createElement() and add it with appendChild().

js
const div = document.createElement('div');
div.innerText = 'Hello';
document.body.appendChild(div);
3. What is Event Bubbling? And how does it work?

When I click a child element, the click also goes up to its parent, then to the next parent, and so on.

4. What is Event Delegation in JavaScript? Why is it useful?

I put one event listener on the parent, not on every child. It is useful because it needs less code and also works for new elements.

5. What is the difference between preventDefault() and stopPropagation() methods?
preventDefault() stops the browser's default action, like a form reloading the page.
stopPropagation() stops the event from going up to the parent.
