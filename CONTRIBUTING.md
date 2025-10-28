# Contributing to Trade Swift

We love your input! We want to make contributing to Trade Swift as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, to track issues and feature requests, as well as accept pull requests.

## Pull Requests

Pull requests are the best way to propose changes to the codebase. We actively welcome your pull requests:

1. Fork the repo and create your branch from `main`
2. If you've added code that should be tested, add tests
3. If you've changed APIs, update the documentation
4. Ensure the test suite passes
5. Make sure your code lints
6. Issue that pull request!

## Contribution Guidelines

### Code Style

- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Follow existing naming conventions
- Add comments for complex logic

### Component Structure

```javascript
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ComponentName = ({ prop1, prop2 }) => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Effect logic
  }, []);

  const handleFunction = () => {
    // Handler logic
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{prop1}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
});

export default ComponentName;
```

### Commit Messages

Follow conventional commit format:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:
```
feat(products): add product filtering by price range
fix(auth): resolve login redirect issue
docs(readme): update installation instructions
```

## Bug Reports

We use GitHub issues to track public bugs. Report a bug by [opening a new issue](https://github.com/rav3zster/Trade_swift/issues).

**Great Bug Reports** tend to have:

- A quick summary and/or background
- Steps to reproduce
  - Be specific!
  - Give sample code if you can
- What you expected would happen
- What actually happens
- Notes (possibly including why you think this might be happening, or stuff you tried that didn't work)

### Bug Report Template

```markdown
**Bug Description**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
 - Device: [e.g. iPhone 12, Samsung Galaxy S21]
 - OS: [e.g. iOS 15.0, Android 11]
 - App Version: [e.g. 1.0.0]
 - Expo SDK Version: [e.g. 51.0.37]

**Additional Context**
Add any other context about the problem here.
```

## Feature Requests

We welcome feature requests! Please provide:

- Clear description of the feature
- Use case and motivation
- Possible implementation approach
- Any relevant mockups or examples

### Feature Request Template

```markdown
**Feature Description**
A clear and concise description of what you want to happen.

**Motivation**
Why is this feature needed? What problem does it solve?

**Detailed Design**
How should this feature work? Include mockups if applicable.

**Alternatives**
What alternatives have you considered?

**Additional Context**
Add any other context or screenshots about the feature request here.
```

## Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/Trade_swift.git
   cd Trade_swift
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development server**
   ```bash
   npx expo start
   ```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Place test files next to the components they test
- Use `.test.js` or `.spec.js` extension
- Follow the existing test patterns

Example test:
```javascript
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ProductListItem from '../ProductListItem';

describe('ProductListItem', () => {
  const mockProduct = {
    id: '1',
    name: 'Test Product',
    price: '100',
    imageUrl: 'https://example.com/image.jpg'
  };

  it('renders product information correctly', () => {
    const { getByText } = render(<ProductListItem product={mockProduct} />);
    
    expect(getByText('Test Product')).toBeTruthy();
    expect(getByText('₹100')).toBeTruthy();
  });

  it('calls onPress when tapped', () => {
    const mockOnPress = jest.fn();
    const { getByTestId } = render(
      <ProductListItem product={mockProduct} onPress={mockOnPress} />
    );
    
    fireEvent.press(getByTestId('product-item'));
    expect(mockOnPress).toHaveBeenCalledWith(mockProduct);
  });
});
```

## Code Review Process

1. All submissions require review before merging
2. Reviewers will check for:
   - Code quality and style
   - Performance implications
   - Security considerations
   - Documentation updates
   - Test coverage

## Release Process

1. Version bump in `package.json`
2. Update `CHANGELOG.md`
3. Create release branch
4. Submit pull request
5. After approval, tag release
6. Deploy to app stores

## Areas for Contribution

### High Priority
- [ ] Push notifications implementation
- [ ] Payment gateway integration
- [ ] Advanced search filters
- [ ] Product reviews and ratings
- [ ] Performance optimizations

### Medium Priority
- [ ] Dark mode support
- [ ] Internationalization (i18n)
- [ ] Admin dashboard
- [ ] Analytics integration
- [ ] Better error handling

### Low Priority
- [ ] Social media sharing
- [ ] Product recommendations
- [ ] Advanced animations
- [ ] Voice search
- [ ] AR product preview

## Documentation

### When to Update Documentation

- Adding new features
- Changing existing APIs
- Fixing bugs that affect usage
- Adding new configuration options

### Documentation Style

- Use clear, concise language
- Include code examples
- Add screenshots for UI changes
- Update README.md for major changes

## Community

### Code of Conduct

- Be respectful and inclusive
- Help others learn and grow
- Provide constructive feedback
- Focus on what's best for the community

### Getting Help

- Check existing issues and documentation first
- Join our discussions for questions
- Tag maintainers for urgent issues
- Be patient and respectful

## Recognition

Contributors will be:
- Added to AUTHORS.md file
- Mentioned in release notes
- Given credit in documentation
- Invited to become maintainers (for regular contributors)

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

## Questions?

Feel free to contact the maintainers:
- Email: raveends70@gmail.com
- GitHub: [@rav3zster](https://github.com/rav3zster)

Thank you for contributing to Trade Swift! 🚀