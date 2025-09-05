import React from "react";
import Card from "./components/card";
import Button from "./components/Button";
import StateA from "./components/StateA";
const App = ({title,description}) => {
  return (
    <>
      <div className=" flex  justify-between px-5 py-10">
        <Card title="React.js" description="React is a js framwork If your app has constraints not well-served by existing frameworks," />
        <Card title="Firbase" description="Google cloud If your app has constraints not well-served by existing frameworks,"/>
        <Card title="MogoDB" description="MongoDB is a database If your app has constraints not well-served by existing frameworks,"/>
        <Card title="Express"description="It is use like papeline If your app has constraints not well-served by existing frameworks,"/>
      </div>
{/* dl */}
      <div>
        <Button />
        <StateA/>
      </div>
    </>
  );
};

export default App;
