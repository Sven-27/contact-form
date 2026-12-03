# Frontend Mentor - Contact form solution

![Design preview for the Contact form coding challenge](./assets/images/contact-form.png)

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- Complete the form only using their keyboard
- Have inputs, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Links

- Solution URL: (https://github.com/Sven-27/contact-form)
- Live Site URL: (https://sven-27.github.io/contact-form/)
- Frontend Mentor - (https://www.frontendmentor.io/profile/Sven-27)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Javascript
- Flexbox
- Mobile-first workflow


### What I learned

I have learned to use the correct elements in the HTML and how to give the proper attributes so it can be properly used on screen readers. For example the aria attributes.

```html
<div class="input-fields name-container-1">
  <label
      for="firstname"
      class="text-preset-4"
  >
    First Name 
    <span>*</span>  
  </label>
  <input
    id="firstname"
    type="text"
    name="firstname"
    class="personal-info text-preset-3"
    aria-describedby="firstname-error"
    required
    aria-required="true"
  />
<p id="firstname-error" class="error text-preset-4">This field is required</p>
</div>
```

With CSS i learned how the :has pseudo class works. For example with the check radio button. 

```css
&:has(input[type="radio"]:checked){
  background: var(--green-200);
  outline: 1px solid var(--green-600);
}
```

With Javascript i paid attention that i created dynamic functions so they could be reused. 

```js
function validateInput(name, errorElement) {
  if (name.value === '') {
    errorElement.style.display = 'block';
    name.classList.add('error-border');
    return false;
  } else {
    errorElement.style.display = 'none';
    name.classList.remove('error-border');
    return true;
  }
}
```

## Author

- Frontend Mentor - [@Sven-27] (https://www.frontendmentor.io/profile/Sven-27)

