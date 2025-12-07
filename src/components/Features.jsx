import './Features.css';

import { FaCalendarAlt, FaCommentDots, FaGenderless, FaPuzzlePiece, FaRegEye, FaVideo } from 'react-icons/fa';
import React, { useState } from 'react';

const Features = () => {
  const [expandedFeature, setExpandedFeature] = useState(null);

  const handleToggle = (index) => {
    if (expandedFeature === index) {
      setExpandedFeature(null);
    } else {
      setExpandedFeature(index);
    }
  };

  const features = [
    {
      title: '25, 50, & 75 minute sessions',
      description: 'Use 25-minute sessions to finish quick tasks, or focus for longer with 50 and 75-minute sessions.',
      icon: <FaCalendarAlt />,
    },
    {
      title: 'Favorite partners',
      description: 'Work with your favorite Focusmate partners or choose a coworking buddy.',
      icon: <FaVideo />,
    },
    {
      title: 'Native video',
      description: 'Join your sessions without needing to open any other apps for video calls.',
      icon: <FaCommentDots />,
    },
    {
      title: 'Task Modes',
      description: 'Choose from different task modes like Desk Mode, Moving, and Anything.',
      icon: <FaRegEye />,
    },
    {
      title: 'Quiet Mode',
      description: 'Focus even when you cannot use a microphone in quiet environments like libraries.',
      icon: <FaPuzzlePiece />,
    },
    {
      title: 'Matching preferences',
      description: 'Choose your preferred gender matching for Focusmate sessions.',
      icon: <FaGenderless />,
    },
  ];

  return (
    <div className="features-container">
      <h2 className="features-heading">Features</h2>
      <p className="features-subheading">Learn about what Focusmate has to offer</p>
      
      <div className="feature-cards">
        {features.map((feature, index) => (
          <div
            key={index}
            className="feature-card"
            onClick={() => handleToggle(index)}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
            {expandedFeature === index && (
              <div className="expanded-content">
                More details about this feature.
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
