# WelcomeModal React Component

A beautiful React component created from a Figma design, featuring a modern welcome modal with gradient backgrounds, decorative elements, and interactive features.

## 🎨 Design Features

- **Exact Figma Dimensions**: 491px × 402px modal size
- **Gradient Background**: Beautiful green gradient header (#D0FB8E to #FFFFFF)
- **Decorative Elements**: Layered circular backgrounds and ghost cards
- **Progress Indicators**: Visual progress dots
- **Modern Typography**: Google Sans Display & Google Sans Text fonts
- **Responsive Design**: Mobile-friendly layout
- **Smooth Animations**: Hover effects and transitions

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd figma-to-react-test
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the demo

## 📱 Component Usage

### Basic Implementation

```tsx
import WelcomeModal from "./components/WelcomeModal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>Open Welcome Modal</button>

      <WelcomeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTakeTour={() => {
          console.log("Tour started!");
          setIsModalOpen(false);
        }}
        onMaybeLater={() => {
          console.log("Modal dismissed");
          setIsModalOpen(false);
        }}
      />
    </div>
  );
}
```

### Props Interface

```tsx
interface WelcomeModalProps {
  isOpen: boolean; // Controls modal visibility
  onClose: () => void; // Called when modal should close
  onTakeTour: () => void; // Called when "Take a tour" is clicked
  onMaybeLater: () => void; // Called when "Maybe later" is clicked
}
```

## 🎯 Component Structure

```
WelcomeModal/
├── HeaderSection (Gradient background)
│   ├── CloseButton
│   ├── DecorativeCircles
│   ├── GhostCards
│   └── ProgressIndicator
└── ContentSection (White background)
    ├── Title
    ├── Description
    └── ButtonContainer
        ├── SecondaryButton ("Maybe later")
        └── PrimaryButton ("Take a tour")
```

## 🎨 Design Specifications

### Colors

- **Primary Green**: #3C724F
- **Secondary Green**: #93C9A8
- **Light Green**: #D0FB8E
- **Ghost Card Green**: #B8E5CA
- **Ghost Card Orange**: #FFDED3
- **Text Dark**: #161A18
- **Text Medium**: #6C726E

### Typography

- **Title**: Google Sans Display, 32px, Regular
- **Description**: Google Sans Text, 14px, Regular
- **Buttons**: Google Sans Text, 14px, Medium

### Spacing & Layout

- **Modal Border Radius**: 16px
- **Button Border Radius**: 100px
- **Padding**: 24px (header), 25px (content)
- **Shadow**: 0 8px 25px rgba(0, 0, 0, 0.25)

## 🔧 Customization

The component is built with styled-components, making it easy to customize:

```tsx
// Customize colors
const CustomModal = styled(WelcomeModal)`
  --primary-color: #your-color;
  --secondary-color: #your-color;
`;

// Override specific styles
const StyledModal = styled(WelcomeModal)`
  ${ModalContainer} {
    background: linear-gradient(45deg, #your-gradient);
  }
`;
```

## 📱 Responsive Behavior

- **Desktop**: Full 491px width with all decorative elements
- **Tablet**: Scaled down proportionally
- **Mobile**: Responsive layout with adjusted spacing

## 🧪 Testing

Run the test suite:

```bash
npm test
```

## 🏗️ Build

Create a production build:

```bash
npm run build
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository.

---

Built with ❤️ using React, TypeScript, and styled-components
