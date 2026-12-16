"""Load the selected Open edX production settings with container logging."""

from os import environ

from openedx.core.lib.logsettings import get_docker_logger_config

service = environ["NEXTGEN_OPENEDX_SERVICE"]
if service == "lms":
    from lms.envs.production import *  # noqa: F403
elif service == "cms":
    from cms.envs.production import *  # noqa: F403
else:
    raise ValueError(f"Unsupported Open edX service: {service}")

LOGGING = get_docker_logger_config(service_variant=service)
