import "./App.css";
import fields from "./../data/fields.js";
import { useState } from "react";

function App() {
  const [programmingFields] = useState(fields);
  console.log(programmingFields);

  return (
    <>
      <div id="card">
        <div id="header">
          <h1 className="title">مسیر سبز - راهنمای مسیر شما</h1>
        </div>
        <div id="content">
          <div>
            <select id="select-category">
              {programmingFields.map((field) => (
                <option key={field.id} value={field.title}>
                  {field.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="selected-category-show">
              <span> نقشه اختصاصی شما برای </span>
              <span id="selected-roadmap-title"> فرانت‌اند </span>:
            </div>
          </div>

          {/* <!-- is-empty classNameName --> */}
          <div id="roadmap">
            {/* <!-- <div className="empty-list">
              <p>در ابتدا لطفا حوزه مورد نظر خود را انتخاب فرمایید</p>
            </div> --> */}

            <article className="roadmap-item">
              <span className="roadmap-step">1</span>
              <img
                src="./public/images/javascript.png"
                className="technology-img"
                alt=""
              />
              <div className="roadmap-content">
                <h1 className="technology-name">Next.js</h1>
              </div>
              <div className="img-overlay"></div>
            </article>

            <article className="roadmap-item">
              <span className="roadmap-step">2</span>
              <img
                src="./public/images/TypeScript.png"
                className="technology-img"
                alt=""
              />
              <div className="roadmap-content">
                <h1 className="technology-name">Next.js</h1>
              </div>
              <div className="img-overlay"></div>
            </article>
            <article className="roadmap-item">
              <span className="roadmap-step">3</span>
              <img
                src="./public/images/reactjs.jpg"
                className="technology-img"
                alt=""
              />
              <div className="roadmap-content">
                <h1 className="technology-name">Next.js</h1>
              </div>
              <div className="img-overlay"></div>
            </article>
            <article className="roadmap-item">
              <span className="roadmap-step">4</span>
              <img
                src="./public/images/Nextjs.png"
                className="technology-img"
                alt=""
              />
              <div className="roadmap-content">
                <h1 className="technology-name">Next.js</h1>
              </div>
              <div className="img-overlay"></div>
            </article>

            <article className="roadmap-item">
              <span className="roadmap-step">5</span>
              <img
                src="./public/images/javascript.png"
                className="technology-img"
                alt=""
              />
              <div className="roadmap-content">
                <h1 className="technology-name">Next.js</h1>
              </div>
              <div className="img-overlay"></div>
            </article>
            <article className="roadmap-item">
              <span className="roadmap-step">5</span>
              <img
                src="./public/images/javascript.png"
                className="technology-img"
                alt=""
              />
              <div className="roadmap-content">
                <h1 className="technology-name">Next.js</h1>
              </div>
              <div className="img-overlay"></div>
            </article>
          </div>
        </div>
      </div>

      <div id="background"></div>
    </>
  );
}

export default App;
