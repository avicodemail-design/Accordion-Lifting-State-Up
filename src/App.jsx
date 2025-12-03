import { useState } from "react";
import Accordion from "./Accordion";
import "./App.css";
import faqs from "./data";

function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="max-w-xl mx-auto mt-10 space-y-4">
      {faqs.map((data, index) => (
        <Accordion
          key={data.id}
          question={data.question}
          answer={data.answer}
          isActive={activeIndex === index}
          onShow={() => setActiveIndex(index)}
        />
      ))}
    </div>
  );
}

export default App;
