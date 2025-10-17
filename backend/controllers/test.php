<?php
date_default_timezone_set('Asia/Yangon');

// $lock = date('Y-m-d H:i:s');
$lockUntilTime = date('Y-m-d H:i:s', strtotime("+3 minutes"));
echo $lockUntilTime;