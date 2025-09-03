import React from "react";

const Card = (props) => {
  return (
    <div className="overflow-hidden top-5 left-10 bg-gray-600 h-[400px] w-[300px] border-3 border-red-700 rounded-3xl">
      <div className="container mx-auto ">
        <div>
          <img
            src="https://firebasestorage.googleapis.com/v0/b/global-24bf4.appspot.com/o/internships%2Fthumbnails%2F7.png?alt=media&token=9e51c5ee-c4ad-4d39-84b5-a64081676d4a"
            alt=""
          />
          <div className="relative">
            <div className=" absolute flex  text-slate-50 text-2xl -top-8 ">
              <p className="bg-red-500  px-2 rounded-tr-lg">Explor</p>
            </div>
            <div className=" absolute ck right-0 flex   text-slate-50 text-2xl -top-8 ">
              <p className="bg-red-500 right-0  rounded-tl-lg px-2">
                Limited offer
              </p>
            </div>
          </div>
          <div>
            <h3 className="flex justify-center text-3xl text-white py-2"> {props.title}</h3>
            <p className="p-4 text-xl text-gray-200 flex ">
             {props.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
