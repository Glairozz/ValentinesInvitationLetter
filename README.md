# Valentine's Day Invitation Letter 💕

An interactive Valentine's Day proposal webpage with playful animations and a persistent "No" button that just won't stay put!

## Features 🎉

- **Interactive Yes/No Buttons**: The "No" button runs away from your cursor and shows increasingly desperate messages
- **Growing Yes Button**: Each time you click "No", the "Yes" button gets bigger and bigger
- **Animated Background**: Beautiful gradient animation with romantic colors
- **Celebration Effects**: Confetti-style celebration when "Yes" is finally clicked
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Fun Messages**: Over 15 different messages that appear when avoiding the "No" button

## How It Works 🛠️

- The page starts with a simple question: "Will you be my Valentine?"
- Hovering over or clicking the "No" button makes it jump to random positions on the screen
- Each "No" click makes the "Yes" button grow larger
- Eventually the "Yes" button takes over the entire screen!
- Clicking "Yes" triggers a celebration animation with hearts and emojis

## Technologies Used 💻

- **HTML5**: Semantic structure and content
- **CSS3**: Animations, gradients, and responsive design
- **Vanilla JavaScript**: Interactive button behavior and dynamic content

## File Structure 📁

```
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Interactive JavaScript functionality
├── images/             # Cute images used in the project
│   ├── cute yey.jpg
│   └── cutie beg.jpg
└── README.md           # This file!
```

## Live Demo 🌐

Check out the live version: [Valentine's Invitation Letter](https://glairozz.github.io/ValentinesInvitationLetter/)

## Getting Started 🚀

1. Clone this repository:
   ```bash
   git clone https://github.com/Glairozz/ValentinesInvitationLetter.git
   ```

2. Navigate to the project directory:
   ```bash
   cd ValentinesInvitationLetter
   ```

3. Open `index.html` in your web browser or serve it with a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

## Customization 🎨

- **Messages**: Edit the `noMessages` array in `script.js` to customize the "No" button messages
- **Colors**: Modify the gradient colors in `styles.css` to change the theme
- **Images**: Replace the images in the `images/` folder with your own
- **Animations**: Tweak the animation durations and effects in the CSS

## Made with ❤️

Created as a fun, interactive way to ask that special someone to be your Valentine!

---

*Note: This project was inspired by various Valentine's Day coding challenges and is meant to be a lighthearted, fun experience.*