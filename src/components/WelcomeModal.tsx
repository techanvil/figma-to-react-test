import React from "react";
import styled from "styled-components";

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTakeTour: () => void;
  onMaybeLater: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({
  isOpen,
  onClose,
  onTakeTour,
  onMaybeLater,
}) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        {/* Header Section with Gradient Background */}
        <HeaderSection>
          <CloseButton onClick={onClose}>
            <CloseIcon>×</CloseIcon>
          </CloseButton>

          {/* Decorative Elements */}
          <DecorativeCircles>
            <Circle size="large" />
            <Circle size="medium" />
            <Circle size="small" />
          </DecorativeCircles>

          {/* Ghost Cards */}
          <GhostCardsContainer>
            <GhostCard>
              <GhostCardContent>
                <GhostCardHeader />
                <GhostCardBody color="green" />
                <GhostCardFooter />
              </GhostCardContent>
            </GhostCard>
            <GhostCard>
              <GhostCardContent>
                <GhostCardHeader />
                <GhostCardBody color="orange" />
                <GhostCardFooter />
              </GhostCardContent>
            </GhostCard>
            <GhostCard>
              <GhostCardContent>
                <GhostCardHeader />
                <GhostCardBody color="green" />
                <GhostCardFooter />
              </GhostCardContent>
            </GhostCard>
          </GhostCardsContainer>

          {/* Progress Indicator */}
          <ProgressIndicator>
            <ProgressDot active />
            <ProgressDot />
            <ProgressDot />
            <ProgressDot />
            <ProgressDot />
          </ProgressIndicator>
        </HeaderSection>

        {/* Content Section */}
        <ContentSection>
          <Title>Welcome to Site Kit</Title>
          <Description>
            Initial setup complete! Take a look at the special features Site Kit
            added to your dashboard based on your site goals
          </Description>

          {/* Action Buttons */}
          <ButtonContainer>
            <SecondaryButton onClick={onMaybeLater}>
              Maybe later
            </SecondaryButton>
            <PrimaryButton onClick={onTakeTour}>Take a tour</PrimaryButton>
          </ButtonContainer>
        </ContentSection>
      </ModalContainer>
    </ModalOverlay>
  );
};

// Styled Components
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  width: 491px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
  overflow: hidden;
`;

const HeaderSection = styled.div`
  height: 200px;
  background: linear-gradient(180deg, #d0fb8e 0%, #ffffff 100%);
  position: relative;
  padding: 24px;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #93c9a8;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;

  &:hover {
    background: #7bb894;
  }
`;

const CloseIcon = styled.span`
  line-height: 1;
`;

const DecorativeCircles = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
`;

const Circle = styled.div<{ size: "small" | "medium" | "large" }>`
  border-radius: 50%;
  background: #93c9a8;
  position: absolute;

  ${({ size }) => {
    switch (size) {
      case "small":
        return `
          width: 257px;
          height: 253px;
          top: -126px;
          left: -128px;
        `;
      case "medium":
        return `
          width: 362px;
          height: 369px;
          top: -184px;
          left: -181px;
        `;
      case "large":
        return `
          width: 444px;
          height: 449px;
          top: -224px;
          left: -222px;
        `;
    }
  }}
`;

const GhostCardsContainer = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: 8px;
  z-index: 2;
`;

const GhostCard = styled.div`
  width: 65px;
  height: 35px;
  background: white;
  border-radius: 4px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  overflow: hidden;
`;

const GhostCardContent = styled.div`
  padding: 4px;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const GhostCardHeader = styled.div`
  height: 3px;
  background: #ebeef0;
  border-radius: 2px;
  width: 100%;
`;

const GhostCardBody = styled.div<{ color: "green" | "orange" }>`
  height: 8px;
  background: ${({ color }) => (color === "green" ? "#B8E5CA" : "#FFDED3")};
  border-radius: 5px;
  width: 20px;
`;

const GhostCardFooter = styled.div`
  height: 3px;
  background: #ebeef0;
  border-radius: 2px;
  width: 100%;
`;

const ProgressIndicator = styled.div`
  position: absolute;
  bottom: 16px;
  right: 24px;
  display: flex;
  gap: 10px;
  align-items: center;
`;

const ProgressDot = styled.div<{ active?: boolean }>`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({ active }) => (active ? "#3C724F" : "#B8E5CA")};
`;

const ContentSection = styled.div`
  padding: 25px 24px;
  background: white;
`;

const Title = styled.h1`
  font-family: "Google Sans Display", -apple-system, BlinkMacSystemFont,
    sans-serif;
  font-size: 32px;
  font-weight: 400;
  line-height: 40px;
  color: #161a18;
  margin: 0 0 8px 0;
`;

const Description = styled.p`
  font-family: "Google Sans Text", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #161a18;
  margin: 0 0 24px 0;
  letter-spacing: 0.25px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
`;

const Button = styled.button`
  padding: 10px 16px;
  border-radius: 100px;
  border: none;
  font-family: "Google Sans Text", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const SecondaryButton = styled(Button)`
  background: transparent;
  color: #6c726e;

  &:hover {
    background: rgba(108, 114, 110, 0.1);
  }
`;

const PrimaryButton = styled(Button)`
  background: #3c724f;
  color: white;

  &:hover {
    background: #2f5a3e;
  }
`;

export default WelcomeModal;
