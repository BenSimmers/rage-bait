pkg_manager := `command -v pnpm 2>/dev/null && echo pnpm || echo npm`
run := if pkg_manager == "pnpm" { "pnpm" } else { "npm run" }

install:
    {{pkg_manager}} install

dev:
    {{run}} dev

build:
    {{run}} build

preview:
    {{run}} preview

clean:
    rm -rf dist node_modules
