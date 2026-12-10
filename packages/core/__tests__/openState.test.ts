import * as React from 'react';
import { Store, useStore } from '../store';
import { OpenState, useOpenState } from '../openState';
import { render, act } from '../testing';

describe('OpenState', () => {
  it('applies the Open input only when it changes', () => {
    const s = new OpenState();
    expect(s.syncInput(true)).toBe(true);
    s.set(false);
    expect(s.syncInput(true)).toBe(false);
    expect(s.open).toBe(false);
    expect(s.syncInput(null)).toBe(false);
    expect(s.syncInput(false)).toBe(false);
  });

  it('re-renders subscribed hooks on set', () => {
    const s = new OpenState();
    const Probe = () => React.createElement('span', null, String(useOpenState(s)));
    const view = render(React.createElement(Probe));
    expect(view.container.textContent).toBe('false');
    act(() => {
      s.set(true);
    });
    expect(view.container.textContent).toBe('true');
    view.unmount();
  });
});

describe('Store', () => {
  it('notifies hook consumers', () => {
    const s = new Store<string[]>([]);
    const Probe = () => React.createElement('span', null, useStore(s).join(','));
    const view = render(React.createElement(Probe));
    act(() => {
      s.set(['a', 'b']);
    });
    expect(view.container.textContent).toBe('a,b');
    view.unmount();
  });
});
