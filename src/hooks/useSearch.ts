// src/hooks/useSearch.ts
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useRecoilValueLoadable, useSetRecoilState } from "recoil";
import { queryAtom, resultsSel } from "../state/search";

export function useSearchResults() {
  const { query } = useParams();
  const setQuery = useSetRecoilState(queryAtom);

  useEffect(() => {
    setQuery(query ?? "");
  }, [query, setQuery]);

  return useRecoilValueLoadable(resultsSel);
}
