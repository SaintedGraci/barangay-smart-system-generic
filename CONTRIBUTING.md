# Contributing to Barangay Smart System Boilerplate

Thank you for considering contributing to this project! This boilerplate aims to help Philippine barangays digitize their services.

## 🎯 How You Can Contribute

### 1. Report Bugs
- Use GitHub Issues
- Provide clear reproduction steps
- Include environment details (OS, Node version, etc.)

### 2. Suggest Features
- Open an issue with the "enhancement" label
- Explain the use case
- Consider if it benefits most barangays (not just one specific case)

### 3. Improve Documentation
- Fix typos
- Add examples
- Clarify setup instructions
- Translate documentation (Tagalog translations welcome!)

### 4. Submit Code
- Fork the repository
- Create a feature branch (`git checkout -b feature/amazing-feature`)
- Make your changes
- Test thoroughly
- Commit with clear messages
- Push to your fork
- Open a Pull Request

## 🔧 Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/barangay-smart-system-generic.git

# Install dependencies
cd barangay-smart-system-generic
cd barangay_server && npm install
cd ../barangay_client && npm install

# Set up environment variables
# (Follow CONFIGURATION_GUIDE.md)

# Start development
# Terminal 1
cd barangay_server && npm run dev

# Terminal 2
cd barangay_client && npm run dev
```

## 📋 Code Guidelines

### General Rules
- Keep it generic - no hardcoded barangay-specific values
- Use environment variables for configuration
- Write clear comments
- Follow existing code style

### JavaScript/Node.js
- Use ES6+ syntax
- Use `const` over `let` when possible
- Handle errors properly
- Validate inputs

### React
- Use functional components
- Follow React hooks best practices
- Keep components reusable
- Use TypeScript when possible

### Database
- Use Sequelize ORM
- Create migrations for schema changes
- Never commit sensitive data

## 🧪 Testing

Before submitting:
- Test your changes locally
- Ensure no breaking changes
- Check both client and server work together
- Test on different screen sizes (responsive)

## 📝 Commit Messages

Use clear, descriptive commit messages:

```
✅ Good:
- "Add email validation for resident registration"
- "Fix navigation bug on mobile devices"
- "Update configuration guide with Resend setup"

❌ Bad:
- "fix bug"
- "update"
- "changes"
```

## 🔍 Pull Request Process

1. **Update documentation** if you've changed APIs or configuration
2. **Provide context** - explain what and why
3. **Reference issues** - link related issues
4. **Be patient** - maintainers review as time permits
5. **Be responsive** - address feedback promptly

## 🌐 Localization

We welcome translations! To add a language:

1. Create translation files (follow existing structure)
2. Update documentation in that language
3. Test thoroughly
4. Submit PR

## 🤝 Community Guidelines

- Be respectful and inclusive
- Help others in discussions
- Share your implementation (if public)
- Credit contributors

## 💡 Ideas for Contributions

- **Features**: SMS notifications, mobile app, QR codes
- **Integrations**: Payment gateways, ID verification
- **Documentation**: Video tutorials, deployment guides
- **Localization**: Tagalog, Bisaya, other Philippine languages
- **Templates**: Document templates, email templates
- **Testing**: Unit tests, integration tests

## 📞 Questions?

- Open a GitHub Discussion
- Create an issue with the "question" label
- Check existing issues first

## 🙏 Thank You!

Every contribution helps barangays across the Philippines provide better services to their residents!

---

**Made with ❤️ for Philippine Barangays**
