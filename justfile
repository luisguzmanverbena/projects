# Design Bootstrap Pipeline — Task Runner

# First-time setup: install deps, install skill, configure agent
setup:
    chmod +x setup.sh && ./setup.sh

# Install dependencies for all buildable packages
install:
    cd storybook && npm install
    cd showcase && npm install

# Run wireframe Storybook (port 6007)
storybook:
    cd storybook && npm run storybook

# Build Storybook static site
storybook-build:
    cd storybook && npm run build-storybook

# Run showcase dev server
showcase-dev:
    cd showcase && npm run dev

# Build showcase to single-file HTML and copy to output archive
showcase-build:
    cd showcase && npm run build
    cp showcase/dist/*.html output/05.showcases/

# Preview built showcase
showcase-preview:
    cd showcase && npm run preview

# Build everything
build: storybook-build showcase-build

# Clean build artifacts
clean:
    rm -rf storybook/storybook-static showcase/dist

# Reset output — remove all pipeline artifacts but keep folder READMEs and stories/wireframes/WireframeChrome.tsx
reset:
    find output/01.meetings -type f ! -name 'README.md' -delete
    find output/02.strategy -type f ! -name 'README.md' -delete
    find output/03.pdrs -type f ! -name 'README.md' -delete
    find output/04.wireframes -type f ! -name 'README.md' -delete
    find output/05.showcases -type f ! -name 'README.md' -delete
    find storybook/stories/wireframes -type f ! -name 'WireframeChrome.tsx' -delete
    @echo "Output cleared. READMEs and WireframeChrome.tsx preserved."
