import TimelineBlock from "./TimelineBlock";

function TimelineStepper({ steps }) {
  return (
    <div className="timeline">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "6%",
        }}
      >
        <img src={`/assets/logo.svg`} alt={"logo"} />
      </div>

      <div style={{ marginBottom: "48px" }}>
        <h1 style={{ fontSize: "20px" }}>
          Step 04{" "}
          <span style={{ color: "#f56d3b", fontSize: "12px" }}>/ 05</span>
        </h1>
        <div
          style={{
            backgroundColor: "#eee",
            borderRadius: "8px",
            width: "45%",
            height: "6px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              backgroundColor: "#f97316",
              width: "80%",
              height: "100%",
              borderRadius: "8px 0 0 8px",
            }}
          ></div>
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <div className="connector-container">
          <div className="connector-box">
            <div className="connector">
              <div className="connector-line"></div>
            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 10, paddingTop: "32px" }}>
          {steps.map((step, index) => {
            const side = index % 2 === 0 ? "left" : "right";
            return <TimelineBlock key={step.id} step={step} side={side} />;
          })}
        </div>
      </div>
    </div>
  );
}

export default TimelineStepper;
