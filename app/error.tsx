'use client'

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorCompose = ({ error, reset } : ErrorProps) => {
    return (
        <div className="bg-red-500 text-white">
            {error.message}
            <button className="border border-white bg-white text-black p-2 m-2"
                onClick={reset}
            >
                De nuevo
            </button>
        </div>
    )
}

export default ErrorCompose