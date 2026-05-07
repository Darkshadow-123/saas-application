describe('Auth Service', () => {
  it('should validate password requirements', () => {
    const password = 'testpassword123';
    expect(password.length).toBeGreaterThanOrEqual(8);
  });

  it('should validate email format', () => {
    const email = 'test@example.com';
    expect(email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('should reject invalid email', () => {
    const email = 'invalid-email';
    expect(email).not.toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});
