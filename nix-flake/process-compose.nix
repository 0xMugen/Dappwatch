{inputs, ...}: {
  imports = [
    inputs.process-compose-flake.flakeModule
  ];

  perSystem = {
    config,
    lib,
    pkgs,
    ...
  }: {
    process-compose.start = {
      imports = [
        inputs.services-flake.processComposeModules.default
      ];

      services.postgres."pg1" = {
        enable = true;
        port = 5433;

        superuser = "dappwatch";
        initialScript.after = ''
          ALTER DATABASE dappwatch OWNER TO dappwatch;
          GRANT ALL PRIVILEGES ON DATABASE dappwatch TO dappwatch;
        '';

        initialDatabases = [
          {
            name = "dappwatch";
          }
        ];
      };

      # Override environment for PostgreSQL to ensure it uses postgres superuser
      settings.processes.pg1.environment = {
        PGUSER = ""; # Clear PGUSER to use default postgres user
      };

      # Run SvelteKit development server
      settings.processes.svelte-dev = {
        command = "pnpm run dev";
        working_dir = "$PRJ_ROOT";
        depends_on."pg1".condition = "process_healthy";
        environment = {
          PGHOST = "localhost";
          PGPORT = "5433";
          PGDATABASE = "dappwatch";
          PGUSER = "dappwatch";
          PGPASSWORD = "dappwatch";
          NODE_ENV = "development";
        };
      };
    };
  };
}
