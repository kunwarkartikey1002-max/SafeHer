import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const useVoiceCommand = (keywords = ['help', 'emergency', 'safe'], onMatch) => {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const recog = new SpeechRecognition();
    recog.continuous = true;
    recog.interimResults = false;
    recog.lang = 'en-US';

    recog.onresult = (event) => {
      const current = event.resultIndex;
      const transcript = event.results[current][0].transcript.toLowerCase();
      
      console.log('Voice recognized:', transcript);
      
      const matched = keywords.some(keyword => transcript.includes(keyword.toLowerCase()));
      
      if (matched) {
        if (onMatch) onMatch(transcript);
      }
    };

    recog.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        setIsListening(false);
        toast.error('Microphone access denied. Please enable it to use voice commands.');
      }
    };

    setRecognition(recog);

    return () => {
      recog.stop();
    };
  }, [keywords, onMatch]);

  useEffect(() => {
    if (recognition) {
      if (isListening) {
        try {
          recognition.start();
        } catch(e) {
          // Ignore "already started" errors
        }
      } else {
        recognition.stop();
      }
    }
  }, [isListening, recognition]);

  // Make it restart automatically if it ends while we still want it listening
  useEffect(() => {
    if (recognition) {
      recognition.onend = () => {
        if (isListening) {
          try {
            recognition.start();
          } catch(e) {}
        }
      };
    }
  }, [recognition, isListening]);

  const toggleListening = useCallback(() => {
    if (!supported) {
      toast.error('Voice recognition is not supported in this browser.');
      return;
    }

    setIsListening(prev => {
      const next = !prev;
      if (next) {
        toast.success('Voice activated. Say "Help" or "Emergency" to trigger SOS.', { duration: 4000 });
      } else {
        toast('Voice listening disabled.', { icon: '🎤' });
      }
      return next;
    });
  }, [supported]);

  const speakFeedback = useCallback((text) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech to prioritize this
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1.1;
      utterance.rate = 1.0;
      utterance.volume = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  return { isListening, toggleListening, supported, speakFeedback };
};

export default useVoiceCommand;
