# Website Starter Cheatsheet
This is a cheatsheet for those learning web development. You can copy/paste code snippets to create your own interactive website.

## 1. Setting up your files
A basic interactive website is created using the following files:
1. `index.html` - The main file of your website which contains the structure of the page.
2. `style.css` - The style sheet for your website, which contains the styling rules.
3. `script.js` - The script file for your website, which contains the logic of your website.

You can copy the three files in this folder and start from there. 

## 2. Adding content to your HTML file
To display text, images, videos, links, etc. on your website, you can use HTML tags. All of your content should be within the `<body></body>` tag. For this template, you can copy the following HTML tags (or "elements") and paste them within this section of the `index.html` file: 
```html
<!--Your HTML starts here ⤵️-->


<!--Your HTML ends here-->
```
Below are some use cases, and the corresponding HTML tags.
### I want to display a text heading
```html
<h1>This is a heading</h1>
<h2>This is a subheading</h2>
<h3>This is a smaller heading</h3>
```
### I want to display a paragraph of text
```html
<p>This is a paragraph of text.</p>
```
### I want display a list of items
```html
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul>
```
### I want to display an image (the file should be copied into the same folder as the `index.html` file)
```html
<img src="filename.jpg" alt="Image description">
```
### I want to display a video (the file should be copied into the same folder as the `index.html` file)
```html
<video src="myvideo.mp4" width="400" controls></video>
```
### I want to add a link to another website
```html
<a href="https://example.com" target="_blank">Visit Example Website</a>
```
### I want to add a button
```html
<button>Click me!</button>
```
### I want to group things together (for layout or styling)
```html
<div>
  <h2>About Me</h2>
  <p>I love creating interactive art and websites!</p>
</div>
```

### I want to add sounds (the file should be copied into the same folder as the `index.html` file)
```html
<audio src="mysound.mp3" controls></audio>
```

### I want to label an element, so I can change it later (all labels should be unqiue and be written in lowercase without spaces)
```html
<div id="my-label">This is my element</div>
```

## 3. Styling your website
The `style.css` file controls how everything looks. You can change colors, fonts, sizes, spacing, and more. Copy and paste the following code into the `style.css` file:
### I want to change the background color of my page
```css
body {
    background-color: lightblue;
}
```
### I want to change what my text heading looks like
```css
h1 {
    color: darkblue;
    font-size: 2.5em;
}
```
### I want to make my image fit on the page
```css
img {
    width: 100%;
}
```
### I want to change the font of my text
```css
p {
    font-family: Arial, Helvetica, sans-serif;
}
```
### I want to add some space around my elements
```css
div {
    margin: 20px;
    padding: 10px;
    border: 1px solid lightgray;
}
```
### I want to change the color of my button
```css
button {
    background-color: lightgreen;
    color: black;   
}
```

### I want to apply styles to an element I labeled
```css
#my-label {
    color: red;
}
```

## 4. Making your website interactive
The script.js file makes your website come alive! You can make buttons respond to clicks, text appear/disappear, colors change, sounds play, and more. You can combine these features to make your website interaction more interesting. Copy and paste the following code into the `script.js` file:

### I want to make change the styles of an element (replace `my-label` with the label you created in your HTML file)
#### Change the color of an element
```js
document.getElementById('my-label').style.color = 'red';
```
#### Change the background color of an element
```js
document.getElementById('my-label').style.backgroundColor = 'yellow';
```
#### Change the font size of an element
```js
document.getElementById('my-label').style.fontSize = '2em';
```
#### Hide an element
```js
document.getElementById('my-label').style.display = 'none';
```
#### Show an element
```js
document.getElementById('my-label').style.display = 'none';
```

### I want to make a button respond to a click
```js
const button = document.querySelector('button');
button.addEventListener('click', () => {
    // Paste more code here to make the button respond to a click (like the examples above)
    
});
```

### I want to play/pause a sound 
```js
document.getElementById("my-label").play();
document.getElementById("my-label").pause();
```

## 5. Deploying your website
To deploy your website, you can use GitHub Pages. Here are the steps:
1. Go to the `Settings` tab of your repository.
2. Scroll down to the `GitHub Pages` section.
3. Select the `main` branch as the source.
4. Click `Save` and wait 1-2 minutes.
5. Your website should be live at `https://username.github.io/repository-name/`!


## 6. Additional Resources
- [HTML Cheat Sheet](https://www.w3schools.com/html/html_cheat_sheet.asp)
- [CSS Cheat Sheet](https://www.w3schools.com/css/css_cheat_sheet.asp)
- [JavaScript Cheat Sheet](https://www.w3schools.com/js/js_cheat_sheet.asp)
- [JavaScript Reference](https://www.w3schools.com/js/js_ref.asp)
- [JavaScript Tutorial](https://www.w3schools.com/js/js_tutorial.asp)
- [JavaScript Tutorials](https://www.w3schools.com/js/default.asp)
- [JavaScript Examples](https://www.w3schools.com/js/js_examples.asp)
- [JavaScript Examples](https://www.w3schools.com/js/js_examples.asp)
- [JavaScript Examples](https://www.w3schools.com/js/js_examples.asp)

## Common Errors
- Make sure your HTML tags are properly opened and closed. For example, `<div></div>`, `<p></p>`, etc.
- Make sure your HTML tags are spelled correctly.
- Make sure the `id` in your HTML matches the `id` in your JavaScript code.






