# Retro UI Components

A collection of retro-styled UI components with a pixel-art aesthetic, perfect for game interfaces or nostalgic web applications.

![Retro UI Components Preview](https://via.placeholder.com/800x400/aeb197/000000?text=Retro+UI+Components)

## ✨ Features

- 🎮 **Retro/pixel-art styling** - Authentic 8-bit game interface look
- 📱 **Custom form components** - Radio buttons, checkboxes, sliders with retro styling
- 🎨 **Multiple theme modes** - Switch between different color schemes
- 🖱️ **Interactive tab system** - Functional buttons with visual feedback
- 💻 **Cross-browser compatible** - Works across modern browsers
- 🚀 **Lightweight** - Pure CSS and vanilla JavaScript

## 🎯 Components Included

### Form Elements
- **Custom Radio Buttons** - Styled with pixel block characters
- **Retro Checkboxes** - Custom checked states with visual feedback
- **Toggle Switches** - Checkbox alternatives with checkmark indicators
- **Range Sliders** - Custom styled sliders with retro thumbs
- **Input Fields** - Text, textarea, select, and date inputs
- **Themed Buttons** - Interactive buttons with hover and active states

### Special Features
- **Error State Styling** - Visual feedback for form validation
- **Focus Management** - Custom focus states that match the retro theme
- **Theme Switching** - Dynamic background color changes

## 🚀 Demo

[Live Demo](https://yourusername.github.io/retro-ui-components)

## 📦 Installation

### Option 1: Clone the Repository
```bash
git clone https://github.com/yourusername/retro-ui-components.git
cd retro-ui-components
```

### Option 2: Download CSS Only
Include the CSS file in your project:
```html
<link rel="stylesheet" href="path/to/style.css" />
<link href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet" />
```

## 💻 Usage

### Basic HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Retro App</title>
    <link href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="CSS/style.css">
</head>
<body>
    <div class="container">
        <!-- Your retro components here -->
    </div>
    <script src="js/script.js"></script>
</body>
</html>
```

### Component Examples

#### Radio Buttons
```html
<div class="retro-radio-group">
    <input type="radio" id="radio1" name="option" checked />
    <label for="radio1">Option A</label>
    
    <input type="radio" id="radio2" name="option" />
    <label for="radio2">Option B</label>
</div>
```

#### Checkboxes
```html
<div class="retro-checkbox-group">
    <input type="checkbox" id="check1" checked />
    <label for="check1">Checkbox A</label>
    
    <input type="checkbox" id="check2" />
    <label for="check2">Checkbox B</label>
</div>
```

#### Toggle Switches
```html
<div class="toggle-group">
    <input type="checkbox" id="toggle1" />
    <label for="toggle1">Toggle Option</label>
</div>
```

## 🎨 Customization

### Color Scheme
The main colors used in the theme:
- **Background**: `#aeb197` (Sage green)
- **Component Background**: `#dde0cb` (Light sage)
- **Borders**: `#000000` (Black)
- **Accent Colors**: `#a2b1c4` (Blue), `#d49494` (Red for errors)

### CSS Variables (Optional Enhancement)
You can modify the CSS to use custom properties for easier theming:
```css
:root {
  --retro-bg: #aeb197;
  --retro-component-bg: #dde0cb;
  --retro-border: #000000;
  --retro-accent: #a2b1c4;
  --retro-error: #d49494;
}
```

## 🌐 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📁 Project Structure

```
retro-ui-components/
├── index.html          # Demo page
├── CSS/
│   └── style.css       # Main stylesheet
├── js/
│   └── script.js       # JavaScript functionality
├── README.md           # This file
├── LICENSE             # MIT License
└── .gitignore         # Git ignore rules
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style
- Test across different browsers
- Update documentation for new features
- Keep the retro aesthetic consistent

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **VT323 Font** - Google Fonts for the perfect retro monospace font
- **Pixel Art Community** - Inspiration for the visual design
- **Retro Gaming** - For the nostalgic color palette and styling

## 📧 Contact

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Issues**: [Report bugs or request features](https://github.com/yourusername/retro-ui-components/issues)

---

Made with ❤️ for the retro computing community
