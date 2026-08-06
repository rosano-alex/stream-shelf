const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const DEPLOYMENT_TARGET = '16.0';
const MARKER = '# withTvosPodDeploymentTarget';

/**
 * Xcode's `CxxStdlib.swiftmodule` for appletvsimulator requires tvOS >= 16.0,
 * but many podspecs still declare 15.1, which fails the build with:
 *
 *   error: compiling for tvOS 15.1, but module 'CxxStdlib' has a minimum
 *   deployment target of tvOS 16.0
 *
 * `expo-build-properties` raises the *app* target but not the individual pod
 * targets, so this plugin appends a post_install hook that forces every pod
 * target to the same minimum. Without it, the fix would be lost on every
 * `expo prebuild --clean`.
 */
module.exports = function withTvosPodDeploymentTarget(config) {
  return withDangerousMod(config, [
    'ios',
    async (cfg) => {
      const podfilePath = path.join(cfg.modRequest.platformProjectRoot, 'Podfile');
      const contents = fs.readFileSync(podfilePath, 'utf8');

      if (contents.includes(MARKER)) {
        return cfg;
      }

      const anchor = '      :ccache_enabled => ccache_enabled?(podfile_properties),\n    )';
      if (!contents.includes(anchor)) {
        throw new Error(
          'withTvosPodDeploymentTarget: could not find the react_native_post_install anchor in the Podfile.',
        );
      }

      const injected = `${anchor}

    ${MARKER}
    installer.pods_project.targets.each do |pod_target|
      pod_target.build_configurations.each do |bc|
        bc.build_settings['TVOS_DEPLOYMENT_TARGET'] = '${DEPLOYMENT_TARGET}'
        bc.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${DEPLOYMENT_TARGET}'
      end
    end`;

      fs.writeFileSync(podfilePath, contents.replace(anchor, injected));
      return cfg;
    },
  ]);
};
