import React, { useState, useRef, useEffect } from "react";
import {
  FaBold, FaUnderline, FaLink, FaHeading, FaParagraph, FaAlignLeft, FaAlignCenter, FaAlignRight, FaPaintBrush
} from "react-icons/fa";
import { PiTextItalicBold, PiListBulletsBold, PiListNumbers } from "react-icons/pi";
import { IoImageOutline } from "react-icons/io5";
import { BsAlphabetUppercase } from "react-icons/bs";
import { RxLetterCaseLowercase } from "react-icons/rx";
import { FaMagnifyingGlassPlus } from "react-icons/fa6";
import { FaSearchMinus } from "react-icons/fa";

const TextEditor = ({ description, onChange }) => {
  const [htmlContent, setHtmlContent] = useState(description || "");
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== description) {
      editorRef.current.innerHTML = description;
    }
  }, [description]);

  const handleTextChange = () => {
    const updatedContent = editorRef.current.innerHTML;
    setHtmlContent(updatedContent);
    onChange(updatedContent);
  };

  const executeCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current.focus();
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = document.createElement("img");
        img.src = e.target.result;
        img.style.maxWidth = "100%";
        editorRef.current.appendChild(img);
      };
      reader.readAsDataURL(file);
    }
  };

  const addLink = () => {
    const url = prompt("Enter the URL for the link:", "https://");
    if (url) {
      executeCommand("createLink", url);
    }
  };

  const toggleUpperCase = () => {
    const selection = window.getSelection().toString();
    if (selection) {
      const transformedText = selection.toUpperCase();
      executeCommand("insertText", transformedText);
    }
  };

  const toggleLowerCase = () => {
    const selection = window.getSelection().toString();
    if (selection) {
      const transformedText = selection.toLowerCase();
      executeCommand("insertText", transformedText);
    }
  };

  const addHeading = (headingType) => {
    executeCommand("formatBlock", headingType);
  };

  const changeTextColor = (color) => {
    executeCommand("foreColor", color);
  };

  const increaseFontSize = () => {
    executeCommand("fontSize", "5");
  };

  const decreaseFontSize = () => {
    executeCommand("fontSize", "2");
  };

  const saveContent = () => {
    console.log(htmlContent);
  };

  return (
    <div className="content1-form">
      <div className="body-content">
        <div className="body-head">
          <div className="btn-type-container">
            <div className="te-icons">
              <button className="svg-btn-type" onClick={() => addHeading("H2")} title="Heading 2"><FaHeading /></button>
              <button className="svg-btn-type" onClick={() => addHeading("P")} title="Paragraph"><FaParagraph /></button>
              <button className="svg-btn-type" onClick={() => executeCommand("bold")} title="Bold"><FaBold /></button>
              <button className="svg-btn-type" onClick={() => executeCommand("italic")} title="Italic"><PiTextItalicBold /></button>
              <button className="svg-btn-type" onClick={() => executeCommand("underline")} title="Underline"><FaUnderline /></button>
              <button className="svg-btn-type" onClick={() => executeCommand("insertUnorderedList")} title="Bulleted List"><PiListBulletsBold /></button>
              <button className="svg-btn-type" onClick={addLink} title="Insert Link"><FaLink /></button>
              <button className="svg-btn-type" onClick={() => changeTextColor("red")} title="Red Text"><FaPaintBrush />Red</button>
              <button className="svg-btn-type" onClick={() => changeTextColor("blue")} title="Blue Text"><FaPaintBrush />Blue</button>
              <button className="svg-btn-type" onClick={increaseFontSize} title="Increase Font Size"><FaMagnifyingGlassPlus />A+</button>
              <button className="svg-btn-type" onClick={decreaseFontSize} title="Decrease Font Size"><FaSearchMinus />A-</button>
              <button className="svg-btn-type" onClick={() => executeCommand("justifyLeft")} title="Align Left"><FaAlignLeft /></button>
              <button className="svg-btn-type" onClick={() => executeCommand("justifyCenter")} title="Align Center"><FaAlignCenter /></button>
              <button className="svg-btn-type" onClick={() => executeCommand("justifyRight")} title="Align Right"><FaAlignRight /></button>
              <button className="svg-btn-type" onClick={toggleUpperCase} title="Uppercase"><BsAlphabetUppercase /></button>
              <button className="svg-btn-type" onClick={toggleLowerCase} title="Lowercase"><RxLetterCaseLowercase /></button>
              <button className="svg-btn-type" onClick={() => fileInputRef.current.click()} title="Insert Image">
                <IoImageOutline />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="svg-btn-type"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
            </div>
          </div>
        </div>
        <div
          className="course-overview"
          ref={editorRef}
          contentEditable="true"
          onInput={handleTextChange}
          style={{
            minWidth: "150px",
            minHeight: "150px",
            fontSize: "16px",
            color: "#333",
            borderRadius: "5px",
            padding: "10px",
            overflow: "auto",
            border: "1px solid #ccc",
            textAlign: "left",
          }}
        />
      </div>
    </div>
  );
};

export default TextEditor;
