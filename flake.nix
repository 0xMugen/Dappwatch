{
  description = "Dappwatch - SvelteKit application with pnpm and PostgreSQL support";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-25.05";
    flake-parts.url = "github:hercules-ci/flake-parts";
    systems.url = "github:nix-systems/default";
    services-flake.url = "github:juspay/services-flake";
    process-compose-flake.url = "github:Platonic-Systems/process-compose-flake";
  };

  outputs = inputs @ {flake-parts, ...}:
    flake-parts.lib.mkFlake {inherit inputs;} {
      imports = [
        ./nix-flake/process-compose.nix
      ];

      systems = import inputs.systems;

      perSystem = {
        config,
        self',
        inputs',
        pkgs,
        system,
        ...
      }: {
        # pnpm package override with specific version
        _module.args.pkgs = import inputs.nixpkgs {
          inherit system;
          config.allowUnfree = true;

          overlays = [
            (final: prev: {
              # Use the latest version of pnpm
              pnpm = prev.pnpm;
            })
          ];
        };

        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs_24
            pnpm

            postgresql
          ];

          shellHook = ''
            echo "🚀 Dappwatch development environment"
            echo "Node.js: $(node --version)"
            echo "pnpm: $(pnpm --version)"
            echo "PostgreSQL: $(postgres --version)"

            # Create data directory
            export PRJ_DATA_DIR="$PWD/.data"
            mkdir -p "$PRJ_DATA_DIR"

            # Create start command
            start() {
              echo "🚀 Starting Dappwatch development environment..."
              nix run .#start
            }

            echo ""
            echo "💡 Quick start: run 'start' to launch PostgreSQL and SvelteKit dev server with process-compose"
            echo "💡 Or run 'nix run .#start' directly to start the development environment"
          '';
        };

        packages = {
          default = self'.packages.dappwatch;

          dappwatch = pkgs.stdenv.mkDerivation rec {
            pname = "dappwatch";
            version = "0.0.1";

            src = ./.;

            nativeBuildInputs = with pkgs; [
              nodejs_24
              pnpm.configHook
            ];

            pnpmDeps = pkgs.pnpm.fetchDeps {
              pname = "dappwatch";
              version = "0.0.1";
              src = ./.;
              hash = "sha256-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";
            };

            buildPhase = ''
              runHook preBuild
              pnpm build
              runHook postBuild
            '';

            installPhase = ''
              runHook preInstall
              mkdir -p $out
              cp -r build/* $out/
              cp package.json $out/

              # Copy production dependencies
              cp -r node_modules $out/

              # Create a simple startup script
              mkdir -p $out/bin
              cat > $out/bin/dappwatch <<EOF
              #!/bin/sh
              cd $out
              ${pkgs.nodejs_24}/bin/node index.js
              EOF
              chmod +x $out/bin/dappwatch
              runHook postInstall
            '';
          };
        };

        apps = {
          default = self'.apps.dappwatch;

          dappwatch = {
            type = "app";
            program = "${self'.packages.dappwatch}/bin/dappwatch";
          };
        };
      };
    };
}
