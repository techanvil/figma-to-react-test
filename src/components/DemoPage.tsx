import React, { useState } from "react";
import styled from "styled-components";
import WelcomeModal from "./WelcomeModal";

const DemoPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleTakeTour = () => {
    alert("Tour started! This would typically navigate to a tour experience.");
    setIsModalOpen(false);
  };

  const handleMaybeLater = () => {
    alert("Modal dismissed. User chose to skip the tour for now.");
    setIsModalOpen(false);
  };

  return (
    <PageContainer>
      <Header>
        <h1>WelcomeModal Component Demo</h1>
        <p>
          This demonstrates the React component created from the Figma
          WelcomeModal design
        </p>
      </Header>

      <DemoSection>
        <DemoCard>
          <h3>Interactive Demo</h3>
          <p>Click the button below to open the WelcomeModal component</p>
          <OpenButton onClick={handleOpenModal}>Open Welcome Modal</OpenButton>
        </DemoCard>

        <DemoCard>
          <h3>Component Features</h3>
          <FeatureList>
            <li>✅ Responsive design matching Figma specifications</li>
            <li>✅ Gradient background header with decorative elements</li>
            <li>✅ Ghost cards with different color variations</li>
            <li>✅ Progress indicator dots</li>
            <li>✅ Close button with hover effects</li>
            <li>✅ Action buttons (Take a tour, Maybe later)</li>
            <li>✅ Click outside to close functionality</li>
            <li>✅ Smooth hover animations</li>
            <li>✅ Proper TypeScript interfaces</li>
            <li>✅ Styled-components for maintainable CSS</li>
          </FeatureList>
        </DemoCard>

        <DemoCard>
          <h3>Design Details</h3>
          <DesignDetails>
            <p>
              <strong>Dimensions:</strong> 491px × 402px (matching Figma)
            </p>
            <p>
              <strong>Colors:</strong> Green theme (#3C724F, #93C9A8, #D0FB8E)
            </p>
            <p>
              <strong>Typography:</strong> Google Sans Display & Google Sans
              Text
            </p>
            <p>
              <strong>Border Radius:</strong> 16px for modal, 100px for buttons
            </p>
            <p>
              <strong>Shadows:</strong> Drop shadow with 25px radius, 8px offset
            </p>
          </DesignDetails>
        </DemoCard>
      </DemoSection>

      <WelcomeModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onTakeTour={handleTakeTour}
        onMaybeLater={handleMaybeLater}
      />
    </PageContainer>
  );
};

// Styled Components
const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 40px 20px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;

  h1 {
    color: #2c3e50;
    margin-bottom: 16px;
    font-size: 2.5rem;
  }

  p {
    color: #7f8c8d;
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto;
  }
`;

const DemoSection = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
`;

const DemoCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

  h3 {
    color: #2c3e50;
    margin-bottom: 20px;
    font-size: 1.5rem;
  }

  p {
    color: #7f8c8d;
    line-height: 1.6;
    margin-bottom: 20px;
  }
`;

const OpenButton = styled.button`
  background: #3c724f;
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 100px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #2f5a3e;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(60, 114, 79, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;

  li {
    color: #7f8c8d;
    padding: 8px 0;
    border-bottom: 1px solid #ecf0f1;

    &:last-child {
      border-bottom: none;
    }
  }
`;

const DesignDetails = styled.div`
  p {
    margin-bottom: 12px;
    color: #7f8c8d;

    strong {
      color: #2c3e50;
    }
  }
`;

export default DemoPage;
