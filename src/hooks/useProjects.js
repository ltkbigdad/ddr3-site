import { useEffect, useState } from 'react';
import { listPublishedProjects } from '../services/projects';

export default function useProjects() {
  const [state, setState] = useState({ status: 'loading', projects: [], error: null });
  useEffect(() => {
    let alive = true;
    listPublishedProjects()
      .then((projects) => alive && setState({ status: 'ready', projects, error: null }))
      .catch((error) => alive && setState({ status: 'error', projects: [], error }));
    return () => { alive = false; };
  }, []);
  return state;
}
