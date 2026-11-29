import { ImageResponse } from 'next/og';

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
                    fontFamily: 'system-ui, sans-serif',
                    color: '#ffffff',
                }}
            >
                <div
                    style={{
                        fontSize: 72,
                        fontWeight: 700,
                        lineHeight: 1.1,
                        textAlign: 'center',
                        marginBottom: 24,
                    }}
                >
                    Chandrasekaran A
                </div>
                <div
                    style={{
                        fontSize: 36,
                        fontWeight: 400,
                        color: '#94a3b8',
                        textAlign: 'center',
                        marginBottom: 48,
                    }}
                >
                    Senior Frontend Engineer
                </div>
                <div
                    style={{
                        display: 'flex',
                        gap: 24,
                        alignItems: 'center',
                    }}
                >
                    <span style={{ fontSize: 24, color: '#64748b' }}>Coimbatore, India</span>
                    <span
                        style={{
                            width: 1,
                            height: 40,
                            background: 'linear-gradient(to bottom, #334155, #1e293b)',
                        }}
                    />
                    <a
                        href="https://chandrasekaran.dev"
                        style={{
                            fontSize: 24,
                            color: '#60a5fa',
                            textDecoration: 'none',
                        }}
                    >
                        chandrasekaran.dev
                    </a>
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        }
    );
}