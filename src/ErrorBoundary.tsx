import React from 'react';

type Props = {
    children: React.ReactNode;
    resetKey?: string | number;
    fallback?: React.ReactNode;
};

type State = {
    hasError: boolean;
};

class ErrorBoundary extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    componentDidCatch(error: unknown) {
        console.error('Design Skill OS runtime error:', error);
    }

    componentDidUpdate(prevProps: Props) {
        if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
            this.setState({ hasError: false });
        }
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }
            return (
                <div style={{
                    minHeight: '100vh',
                    background: 'oklch(15% 0.02 260)',
                    color: 'oklch(94% 0.01 60)',
                    display: 'grid',
                    placeItems: 'center',
                    padding: '24px',
                    textAlign: 'center',
                    fontFamily: 'Sora, system-ui, sans-serif'
                }}>
                    <div>
                        <h1 style={{ marginBottom: '12px', fontSize: '1.6rem' }}>Design Skill OS recovered from an error</h1>
                        <p style={{ opacity: 0.8 }}>Please refresh once. If it repeats, the latest change will be rolled back safely.</p>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
