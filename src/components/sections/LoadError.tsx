/** Shown in place of content that failed to load. */
export function LoadError({ what, retry }: { what: string; retry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-md">
      <p className="lead">{what} could not be loaded.</p>
      <button type="button" className="btn btn--line" onClick={retry}>
        Load again
      </button>
    </div>
  );
}
