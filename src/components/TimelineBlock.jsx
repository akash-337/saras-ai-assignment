const TimelineBlock = ({ step, side }) => {
  const isLeft = side === "left";
  return (
    <div
      key={step.id}
      style={{
        display: "flex",
        justifyContent: isLeft ? "flex-start" : "flex-end",
        width: "100%",
        marginBottom: "40px",
        position: "relative",
      }}
    >
      {!isLeft && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginRight: "10px",
            marginTop: "4%",
          }}
        >
          <div
            className={`${step.flag}-connector`}
            style={{
              width: "10px",
              height: "10px",
              backgroundColor: "#ff5733",
              borderRadius: "50%",
            }}
          ></div>
          <div
            className={`${step.flag}-connector`}
            style={{
              marginLeft: "4px",
            }}
          ></div>
        </div>
      )}
      <div
        className={`${step.flag}-flag-container`}
        style={{
          marginTop: "4%",
          padding: "24px 40px",
          width: "32%",
          borderRadius: "12px",
          minHeight: "50px",
          height: "inherit",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: "-48px", left: "12px" }}>
          <div style={{ position: "relative" }}>
            <img
              src={`/assets/${step.flag}Flag.svg`}
              alt={`${step.flag} flag`}
            />
          </div>
          <div
            style={{
              position: "absolute",
              top: "5px",
              left: "26px",
              color: "white",
            }}
          >
            {step.id}
          </div>
        </div>
        <div>
          <div className="title">{step.title}</div>
          <div className="skills">
            Skills :
            {step.skills.map((skill, i) => (
              <span key={i} className={`${step.flag}-flag-chip`}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {isLeft && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginLeft: "10px",
            marginTop: "4%",
          }}
        >
          <div
            className={`${step.flag}-connector`}
            style={{
              marginRight: "4px",
            }}
          ></div>
          <div
            style={{
              width: "10px",
              height: "10px",
              backgroundColor: "#ff5733",
              borderRadius: "50%",
            }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default TimelineBlock;
