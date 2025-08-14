import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import { 
  FaMicrophone, 
  FaCamera, 
  FaSearch, 
  FaTimes, 
  FaUpload,
  FaSpinner
} from 'react-icons/fa'
import VoiceSearch from './VoiceSearch'
import VisualSearch from './VisualSearch'
import SearchResults from './SearchResults'
import './SmartSearch.css'

const SmartSearch = ({ onProductSelect }) => {
  const [searchMode, setSearchMode] = useState('text') // 'text', 'voice', 'visual'
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [uploadedImage, setUploadedImage] = useState(null)

  // Handle text search
  const handleTextSearch = async (query) => {
    if (!query.trim()) return

    setIsSearching(true)
    try {
      // Implement your text search logic here
      const results = await performTextSearch(query)
      setSearchResults(results)
    } catch (error) {
      console.error('Text search failed:', error)
    } finally {
      setIsSearching(false)
    }
  }

  // Handle voice search results
  const handleVoiceSearchComplete = async (transcript) => {
    setSearchQuery(transcript)
    await handleTextSearch(transcript)
    setSearchMode('text')
  }

  // Handle visual search results
  const handleVisualSearchComplete = async (results) => {
    setSearchResults(results)
    setIsSearching(false)
  }

  // Smart search AI function (integrates with your product database)
  const performTextSearch = async (query) => {
    // This would integrate with your product database
    // For now, using a mock implementation
    const response = await fetch('/api/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        query, 
        type: 'text',
        context: 'jewelry'
      })
    })
    
    if (!response.ok) {
      throw new Error('Search failed')
    }
    
    return await response.json()
  }

  return (
    <div className="smart-search-container">
      {/* Search Mode Toggles */}
      <div className="search-mode-toggles">
        <button
          className={`mode-toggle ${searchMode === 'text' ? 'active' : ''}`}
          onClick={() => setSearchMode('text')}
        >
          <FaSearch />
          Text Search
        </button>
        
        <button
          className={`mode-toggle ${searchMode === 'voice' ? 'active' : ''}`}
          onClick={() => setSearchMode('voice')}
        >
          <FaMicrophone />
          Voice Search
        </button>
        
        <button
          className={`mode-toggle ${searchMode === 'visual' ? 'active' : ''}`}
          onClick={() => setSearchMode('visual')}
        >
          <FaCamera />
          Visual Search
        </button>
      </div>

      {/* Search Interface */}
      <div className="search-interface">
        {searchMode === 'text' && (
          <div className="text-search-section">
            <div className="search-input-wrapper">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTextSearch(searchQuery)}
                placeholder="Search for 'gold necklace for wedding' or 'diamond earrings under 5000'"
                className="smart-search-input"
              />
              
              <button 
                onClick={() => handleTextSearch(searchQuery)}
                className="search-btn"
                disabled={isSearching}
              >
                {isSearching ? <FaSpinner className="spinning" /> : <FaSearch />}
              </button>
            </div>

            {/* Smart Suggestions */}
            <div className="search-suggestions">
              <div className="suggestion-categories">
                <span>Try: </span>
                <button onClick={() => setSearchQuery('bridal jewelry sets')}>
                  Bridal Sets
                </button>
                <button onClick={() => setSearchQuery('traditional gold earrings')}>
                  Gold Earrings
                </button>
                <button onClick={() => setSearchQuery('diamond rings under 10000')}>
                  Diamond Rings
                </button>
              </div>
            </div>
          </div>
        )}

        {searchMode === 'voice' && (
          <VoiceSearch
            onSearchComplete={handleVoiceSearchComplete}
            onModeChange={setSearchMode}
          />
        )}

        {searchMode === 'visual' && (
          <VisualSearch
            onSearchComplete={handleVisualSearchComplete}
            onImageUpload={setUploadedImage}
          />
        )}
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <SearchResults 
          results={searchResults}
          onProductSelect={onProductSelect}
          searchQuery={searchQuery}
          uploadedImage={uploadedImage}
        />
      )}
    </div>
  )
}

export default SmartSearch
