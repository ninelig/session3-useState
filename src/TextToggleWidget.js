// src/TextToggleWidget.js
import React, { useState } from 'react';

function TextToggleWidget() {
 const [text,setText]=useState("");
 const clientInput = (event => {
    setText(event.target.value);
    console.log('შეყვანილი ტექსტი შეიცვალა', event.target.value);

 });

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">ინტერაქტიული ტექსტი და გადამრთველი</h3>
      <label htmlFor='logInput'>დაბეჭდე</label>
      <input
      id='logInput'
      type='text'
      onChange={clientInput}
      placeholder='ნახე კონსოლი მნიშვნელობისთვის'
      />
      <p> მიდინარე ტექსტია:<strong>{text}</strong></p>
    </div>
  );
}

export default TextToggleWidget;


