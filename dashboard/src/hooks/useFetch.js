import { useEffect, useState } from "react";

// const { data, loading, error, reload } = useFetch(getJoinRequests);
export default function useFetch(load, deps = []) {
  const [result, setResult] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    Promise.resolve()
      .then(load)
      .then((data) => alive && setResult({ data, error: "", deps: [...deps], tick }))
      .catch((e) => alive && setResult({ data: null, error: e.message || "Something went wrong.", deps: [...deps], tick }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const current = result?.tick === tick
    && result.deps.length === deps.length
    && result.deps.every((value, index) => Object.is(value, deps[index]));

  return {
    data: current ? result.data : null,
    loading: !current,
    error: current ? result.error : "",
    reload: () => setTick((value) => value + 1),
  };
}
