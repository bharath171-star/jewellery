import React, { useState, useEffect } from 'react'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import { FaMicrophone, FaStop, FaVolumeUp } from 'react-icons/fa'

const VoiceSearch = ({ onSearchComplete, onModeChange }) => {
  const [isListening, setIsListening] = useState(false)
  const [voiceCommand, setVoiceCommand] = useState('')
  
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition()

  useEffect(() => {
    if (transcript) {
      setVoiceCommand(transcript)
    }
  }, [transcript])

  const startListening = () => {
    resetTranscript()
    setIsListening(true)
    SpeechRecognition.startListening({ 
      continuous: true,
      language: 'en-IN' // Support for Indian English
    })
  }

  const stopListening = () => {
    setIsListening(false)
    SpeechRecognition.stopListening()
    
    if (transcript) {
      onSearchComplete(transcript)
    }
  }

  const handleVoiceCommand = (command) => {
    // Process voice commands for jewelry-specific searches
    let processedCommand = command.toLowerCase()
    
    // Convert voice patterns to search queries
    if (processedCommand.includes('show me') || processedCommand.includes('find')) {
      processedCommand = processedCommand.replace(/show me|find/g, '').trim()
    }
    
    if (processedCommand.includes('cheap') || processedCommand.includes('affordable')) {
      processedCommand += ' under 3000'
    }
    
    return processedCommand
  }

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="voice-search-not-supported">
        <p>Voice search is not supported in your browser.</p>
        <p>Please try using Chrome or Edge for the best experience.</p>
        <button onClick={() => onModeChange('text')} className="btn btn-primary">
          Use Text Search Instead
        </button>
      </div>
    )
  }

  return (
    <div className="voice-search-container">
      <div className="voice-interface">
        <div className={`microphone-animation ${listening ? 'listening' : ''}`}>
          <button
            className={`voice-btn ${listening ? 'listening' : ''}`}
            onClick={listening ? stopListening : startListening}
          >
            {listening ? <FaStop /> : <FaMicrophone />}
          </button>
          
          {listening && (
            <div className="sound-waves">
              <div className="wave wave1"></div>
              <div className="wave wave2"></div>
              <div className="wave wave3"></div>
            </div>
          )}
        </div>

        <div className="voice-status">
          {listening ? (
            <div className="listening-status">
              <FaVolumeUp />
              <span>Listening... Say something like "Show me gold necklaces"</span>
            </div>
          ) : (
            <div className="ready-status">
              <span>Click the microphone and start speaking</span>
            </div>
          )}
        </div>

        {/* Live Transcript Display */}
        {transcript && (
          <div className="voice-transcript">
            <h4>You said:</h4>
            <p>"{transcript}"</p>
            
            {!listening && (
              <div className="transcript-actions">
                <button 
                  onClick={() => onSearchComplete(handleVoiceCommand(transcript))}
                  className="btn btn-primary"
                >
                  Search Now
                </button>
                
                <button 
                  onClick={() => {
                    resetTranscript()
                    startListening()
                  }}
                  className="btn btn-secondary"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        )}

        {/* Voice Search Tips */}
        <div className="voice-tips">
          <h5>Voice Search Examples:</h5>
          <ul>
            <li>"Find gold earrings under 5000"</li>
            <li>"Show me bridal jewelry sets"</li>
            <li>"Diamond rings for engagement"</li>
            <li>"Traditional temple jewelry"</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default VoiceSearch
