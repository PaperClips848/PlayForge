import "../styles/components/viewport.css";

export default function Viewport() {
  const html = `
    <!DOCTYPE html>
    <html>
      <body style="margin:0; background:black; color:white;">
        <h1 style="text-align:center;">Game Preview</h1>
      </body>
    </html>
  `;

  return (
    <div className="viewport">

      {/* <iframe
        className="viewport-frame"
        srcDoc={html}  // ✅ live preview
        title="Game Preview"
      /> */}

    </div>
  );
}
