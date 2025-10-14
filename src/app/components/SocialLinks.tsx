type Props = {
  githubUrl: string;
  linkedinUrl: string;
};

export default function SocialLinks({ githubUrl, linkedinUrl }: Props) {
  return (
    <div className="flex items-center gap-3">
      <a
        href={githubUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="btn-neon text-sm"
      >
        <span>GitHub</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z" fill="currentColor"/>
        </svg>
      </a>
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="btn-neon text-sm"
      >
        <span>LinkedIn</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4.983 3.5C4.983 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.103 1 2.483 1 4.983 2.12 4.983 3.5zM.27 8h4.428v14.5H.27V8zm7.548 0h4.243v1.98h.06c.59-1.12 2.03-2.3 4.176-2.3 4.468 0 5.29 2.94 5.29 6.76V22.5H17.08V15.7c0-1.62-.03-3.7-2.25-3.7-2.25 0-2.59 1.76-2.59 3.58V22.5H7.818V8z" fill="currentColor"/>
        </svg>
      </a>
    </div>
  );
}


