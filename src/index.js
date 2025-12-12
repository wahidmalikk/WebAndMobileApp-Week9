import React from 'react';
import ReactDOM from 'react-dom/client'; // UPDATED IMPORT
import './index.css';
import FacebookEmojiCounter from './Facebookemoji';
import ToggleMode from './ToggleModeComponent';

// UPDATED: Create a root and then render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.Fragment>
    <FacebookEmojiCounter type="Like" />
    <FacebookEmojiCounter type="Love" />
    <FacebookEmojiCounter type="happy" />
    <ToggleMode />
  </React.Fragment>
);