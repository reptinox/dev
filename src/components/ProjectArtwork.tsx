import '../styles/artwork.css'

export default function ProjectArtwork() {
  return (
    <svg className="project-artwork" viewBox="0 0 720 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Project cover illustration." focusable="false">
      <rect width="720" height="320" fill="#d9deea" />
      <g fill="#f4f4ef" stroke="#8e9cba">
        {[0, 1, 2].map((index) => (
          <path key={index} transform={`translate(0 ${-16 * index})`} d="m174 188 186-98 186 75-186 98z" />
        ))}
      </g>
    </svg>
  )
}
