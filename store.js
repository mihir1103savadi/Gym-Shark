let state = {
  preferences: {
    defaultRestSec: 120,
    theme: 'system'
  }
};

const listeners = [];

export function getState() {
  return state;
}

export function setState(newState) {
  state = { ...state, ...newState };
  listeners.forEach(l => l(state));
}

export function subscribe(listener) {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index > -1) listeners.splice(index, 1);
  };
}

export function dispatch(action) {
  // Simple action handling for now
  switch(action.type) {
    case 'SET_PREFERENCES':
      setState({ preferences: { ...state.preferences, ...action.payload } });
      break;
    default:
      break;
  }
}
