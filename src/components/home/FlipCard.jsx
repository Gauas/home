import { createContext, useContext, useMemo } from "react";

const FlipCardContext = createContext(null);

function useFlipCard() {
  const context = useContext(FlipCardContext);
  if (!context) {
    throw new Error("FlipCard.Front and FlipCard.Back must be used within <FlipCard>.");
  }
  return context;
}

function FlipCardRoot({ rotate = "y", className = "", children, ...props }) {
  const value = useMemo(() => ({ rotate }), [rotate]);

  return (
    <FlipCardContext.Provider value={value}>
      <div
        className={`gr-flip-card gr-flip-card--${rotate} ${className}`.trim()}
        {...props}
      >
        <div className="gr-flip-card-inner">{children}</div>
      </div>
    </FlipCardContext.Provider>
  );
}

function FlipCardFront({ className = "", children, ...props }) {
  useFlipCard();
  return (
    <div className={`gr-flip-face gr-flip-face--front ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

function FlipCardBack({ className = "", children, ...props }) {
  const { rotate } = useFlipCard();
  return (
    <div
      className={`gr-flip-face gr-flip-face--back gr-flip-face--back-${rotate} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

const FlipCard = Object.assign(FlipCardRoot, {
  Front: FlipCardFront,
  Back: FlipCardBack,
});

export default FlipCard;
export { FlipCard, FlipCardBack, FlipCardFront, FlipCardRoot };
