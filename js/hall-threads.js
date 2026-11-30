/* ==========================================================================
   碑林 · 原著人物互聊种子
   说明：对白为二创，不是原著原文；资料级别见各线程 sourceNote。
   ========================================================================== */
(function () {
  "use strict";
  const XD = (window.XD = window.XD || {});
  XD.HALL_THREADS = {
  "thread-qixuanmen": {
    "id": "thread-qixuanmen",
    "order": 1,
    "title": "七玄门 · 旧山门",
    "kicker": "人物互聊 · 旧事",
    "participants": [
      "legend-hanli",
      "legend-lifeiyu",
      "legend-zhang-tie",
      "legend-mo-dafu",
      "legend-mo-caihuan"
    ],
    "participantNames": [
      "韩立",
      "厉飞雨",
      "张铁",
      "墨大夫",
      "墨彩环"
    ],
    "evidence": "原著明文关系 / 二创对白",
    "sourceNote": "七玄门、韩立与厉飞雨/张铁的旧交、墨大夫夺舍线、墨彩环无灵根，均为可核查的早期主线；具体对白为二创。",
    "messages": [
      {
        "id": "thread-qixuanmen-s1",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "七玄门那段日子，我后来很少提。不是忘了，是不知道该怎么算。",
        "replyTo": null
      },
      {
        "id": "thread-qixuanmen-s2",
        "legendId": "legend-lifeiyu",
        "name": "厉飞雨",
        "text": "你少来。你顶着我的名字在外头走了那么远，我还没找你收账。",
        "replyTo": {
          "id": "thread-qixuanmen-s1",
          "name": "韩立",
          "text": "七玄门那段日子，我后来很少提。不是忘了，是不知道该怎么算。"
        }
      },
      {
        "id": "thread-qixuanmen-s3",
        "legendId": "legend-zhang-tie",
        "name": "张铁",
        "text": "厉兄，你那把刀还在不在？当年在山里，你借我劈过柴。",
        "replyTo": {
          "id": "thread-qixuanmen-s2",
          "name": "厉飞雨",
          "text": "你少来。你顶着我的名字在外头走了那么远，我还没找你收账。"
        }
      },
      {
        "id": "thread-qixuanmen-s4",
        "legendId": "legend-mo-dafu",
        "name": "墨大夫",
        "text": "张铁，你还是这么老实。老实人，最容易被别人拿去当棋子。",
        "replyTo": {
          "id": "thread-qixuanmen-s3",
          "name": "张铁",
          "text": "厉兄，你那把刀还在不在？当年在山里，你借我劈过柴。"
        }
      },
      {
        "id": "thread-qixuanmen-s5",
        "legendId": "legend-mo-caihuan",
        "name": "墨彩环",
        "text": "韩大哥，我只想问一句：没有灵根的人，后来还有人记得吗？",
        "replyTo": {
          "id": "thread-qixuanmen-s1",
          "name": "韩立",
          "text": "七玄门那段日子，我后来很少提。不是忘了，是不知道该怎么算。"
        }
      },
      {
        "id": "thread-qixuanmen-s6",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "记得。彩环，你不该只活在我的记忆里。",
        "replyTo": {
          "id": "thread-qixuanmen-s5",
          "name": "墨彩环",
          "text": "韩大哥，我只想问一句：没有灵根的人，后来还有人记得吗？"
        }
      }
    ]
  },
  "thread-huangfenggu": {
    "id": "thread-huangfenggu",
    "order": 2,
    "title": "黄枫谷 · 清波洞",
    "kicker": "人物互聊 · 师门",
    "participants": [
      "legend-li-huayuan",
      "legend-hong-fu",
      "legend-chen-qiaoqian",
      "legend-dong-xuaner",
      "legend-hanli"
    ],
    "participantNames": [
      "李化元",
      "红拂",
      "陈巧倩",
      "董萱儿",
      "韩立"
    ],
    "evidence": "原著人物 / 师承细节有动画改编，二创对白",
    "sourceNote": "黄枫谷、李化元、红拂、陈巧倩、董萱儿均为原著人物；李化元与韩立的师承细节在不同版本中有差异，因此对白不写“拜师”，只写旧日同门。",
    "messages": [
      {
        "id": "thread-huangfenggu-s1",
        "legendId": "legend-li-huayuan",
        "name": "李化元",
        "text": "清波洞的钟，后来还有人敲吗？",
        "replyTo": null
      },
      {
        "id": "thread-huangfenggu-s2",
        "legendId": "legend-hong-fu",
        "name": "红拂",
        "text": "敲过。只是敲钟的人，换了一拨又一拨。",
        "replyTo": {
          "id": "thread-huangfenggu-s1",
          "name": "李化元",
          "text": "清波洞的钟，后来还有人敲吗？"
        }
      },
      {
        "id": "thread-huangfenggu-s3",
        "legendId": "legend-chen-qiaoqian",
        "name": "陈巧倩",
        "text": "李长老，山门里的桃花，今年开得比往年早。",
        "replyTo": {
          "id": "thread-huangfenggu-s1",
          "name": "李化元",
          "text": "清波洞的钟，后来还有人敲吗？"
        }
      },
      {
        "id": "thread-huangfenggu-s4",
        "legendId": "legend-dong-xuaner",
        "name": "董萱儿",
        "text": "陈师姐，你每年都这么说。",
        "replyTo": {
          "id": "thread-huangfenggu-s3",
          "name": "陈巧倩",
          "text": "李长老，山门里的桃花，今年开得比往年早。"
        }
      },
      {
        "id": "thread-huangfenggu-s5",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "黄枫谷还在。那些没喝完的茶，我后来补上了。",
        "replyTo": {
          "id": "thread-huangfenggu-s1",
          "name": "李化元",
          "text": "清波洞的钟，后来还有人敲吗？"
        }
      }
    ]
  },
  "thread-luanxinghai": {
    "id": "thread-luanxinghai",
    "order": 3,
    "title": "乱星海 · 虚天旧梦",
    "kicker": "人物互聊 · 旧梦",
    "participants": [
      "legend-ziling",
      "legend-yuan-yao",
      "legend-qing-yi",
      "legend-hanli"
    ],
    "participantNames": [
      "紫灵",
      "元瑶",
      "青易",
      "韩立"
    ],
    "evidence": "Wiki/读者整理关系 / 二创对白",
    "sourceNote": "紫灵、元瑶、青易与韩立在乱星海/虚天殿有交集，啼魂与元瑶相关；具体对话与情绪均为二创。",
    "messages": [
      {
        "id": "thread-luanxinghai-s1",
        "legendId": "legend-ziling",
        "name": "紫灵",
        "text": "虚天殿那趟，人人都说自己是去夺宝的。只有我知道，我是去还债的。",
        "replyTo": null
      },
      {
        "id": "thread-luanxinghai-s2",
        "legendId": "legend-yuan-yao",
        "name": "元瑶",
        "text": "紫灵姐姐，你欠的债，后来还清了吗？",
        "replyTo": {
          "id": "thread-luanxinghai-s1",
          "name": "紫灵",
          "text": "虚天殿那趟，人人都说自己是去夺宝的。只有我知道，我是去还债的。"
        }
      },
      {
        "id": "thread-luanxinghai-s3",
        "legendId": "legend-ziling",
        "name": "紫灵",
        "text": "还清了。可有人替我还的那一份，我一直没找到机会还。",
        "replyTo": {
          "id": "thread-luanxinghai-s2",
          "name": "元瑶",
          "text": "紫灵姐姐，你欠的债，后来还清了吗？"
        }
      },
      {
        "id": "thread-luanxinghai-s4",
        "legendId": "legend-qing-yi",
        "name": "青易",
        "text": "你们年轻人说话，总爱把账算得这么细。能活着出来，就已经是赚了。",
        "replyTo": null
      },
      {
        "id": "thread-luanxinghai-s5",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "青易道友说得对。那趟殿里，活着出来的，没几个。",
        "replyTo": {
          "id": "thread-luanxinghai-s4",
          "name": "青易",
          "text": "你们年轻人说话，总爱把账算得这么细。能活着出来，就已经是赚了。"
        }
      },
      {
        "id": "thread-luanxinghai-s6",
        "legendId": "legend-yuan-yao",
        "name": "元瑶",
        "text": "韩立，啼魂后来还肯认你吗？",
        "replyTo": {
          "id": "thread-luanxinghai-s5",
          "name": "韩立",
          "text": "青易道友说得对。那趟殿里，活着出来的，没几个。"
        }
      },
      {
        "id": "thread-luanxinghai-s7",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "它认得我。只是它现在，比我能吃。",
        "replyTo": {
          "id": "thread-luanxinghai-s6",
          "name": "元瑶",
          "text": "韩立，啼魂后来还肯认你吗？"
        }
      }
    ]
  },
  "thread-xinggong": {
    "id": "thread-xinggong",
    "order": 4,
    "title": "星宫 · 旧账",
    "kicker": "人物互聊 · 旧账",
    "participants": [
      "legend-wen-qing",
      "legend-liudao",
      "legend-ling-xiaofeng",
      "legend-lingyuling",
      "legend-jin-kui"
    ],
    "participantNames": [
      "温青",
      "六道极圣",
      "凌啸风",
      "凌玉灵",
      "金奎"
    ],
    "evidence": "Wiki/读者整理关系 / 二创对白",
    "sourceNote": "六道极圣与温青为兄妹、温青与凌啸风为道侣、凌玉灵为星宫继承人，均按项目现有设定与 Wiki 整理处理；亲属细节以原著正文为准。",
    "messages": [
      {
        "id": "thread-xinggong-s1",
        "legendId": "legend-wen-qing",
        "name": "温青",
        "text": "兄长，你当年要是没碰那本功法，会不会还有别的路？",
        "replyTo": null
      },
      {
        "id": "thread-xinggong-s2",
        "legendId": "legend-liudao",
        "name": "六道极圣",
        "text": "路？我走的就是路。你们拦我，才叫不识时务。",
        "replyTo": {
          "id": "thread-xinggong-s1",
          "name": "温青",
          "text": "兄长，你当年要是没碰那本功法，会不会还有别的路？"
        }
      },
      {
        "id": "thread-xinggong-s3",
        "legendId": "legend-ling-xiaofeng",
        "name": "凌啸风",
        "text": "温青，不必问了。他早不是当年的温无咎。",
        "replyTo": {
          "id": "thread-xinggong-s1",
          "name": "温青",
          "text": "兄长，你当年要是没碰那本功法，会不会还有别的路？"
        }
      },
      {
        "id": "thread-xinggong-s4",
        "legendId": "legend-lingyuling",
        "name": "凌玉灵",
        "text": "星宫还在。",
        "replyTo": null
      },
      {
        "id": "thread-xinggong-s5",
        "legendId": "legend-jin-kui",
        "name": "金奎",
        "text": "只要星宫还在，就还有人记得，天星双圣是怎么守下来的。",
        "replyTo": null
      },
      {
        "id": "thread-xinggong-s6",
        "legendId": "legend-liudao",
        "name": "六道极圣",
        "text": "记得？记得能挡几道雷？",
        "replyTo": null
      }
    ]
  },
  "thread-huashen": {
    "id": "thread-huashen",
    "order": 5,
    "title": "化神 · 空间节点",
    "kicker": "人物互聊 · 绝路",
    "participants": [
      "legend-xiangzhili",
      "legend-feng-laoguai",
      "legend-hu-qinglei"
    ],
    "participantNames": [
      "向之礼",
      "风老怪",
      "呼庆雷"
    ],
    "evidence": "Wiki/读者整理关系 / 二创对白",
    "sourceNote": "向之礼伪装炼气期、三化神同寻空间节点并同陨，是读者整理中较一致的说法；具体对话为二创。",
    "messages": [
      {
        "id": "thread-huashen-s1",
        "legendId": "legend-xiangzhili",
        "name": "向之礼",
        "text": "空间节点的事，我算了半辈子。最后才知道，命也算在里面。",
        "replyTo": null
      },
      {
        "id": "thread-huashen-s2",
        "legendId": "legend-feng-laoguai",
        "name": "风老怪",
        "text": "向老儿，你当年装炼气期，连我都骗过去了。",
        "replyTo": {
          "id": "thread-huashen-s1",
          "name": "向之礼",
          "text": "空间节点的事，我算了半辈子。最后才知道，命也算在里面。"
        }
      },
      {
        "id": "thread-huashen-s3",
        "legendId": "legend-hu-qinglei",
        "name": "呼庆雷",
        "text": "别争了。灵界还没到，先把眼前这一关过了。",
        "replyTo": null
      },
      {
        "id": "thread-huashen-s4",
        "legendId": "legend-xiangzhili",
        "name": "向之礼",
        "text": "后来者若看到这条留言，别学我们。人界化神，出手一次，寿元就薄一分。",
        "replyTo": null
      },
      {
        "id": "thread-huashen-s5",
        "legendId": "legend-feng-laoguai",
        "name": "风老怪",
        "text": "可要是不出手，还算什么化神。",
        "replyTo": null
      },
      {
        "id": "thread-huashen-s6",
        "legendId": "legend-hu-qinglei",
        "name": "呼庆雷",
        "text": "所以我们都死在这里。",
        "replyTo": null
      }
    ]
  },
  "thread-yanjiabao": {
    "id": "thread-yanjiabao",
    "order": 6,
    "title": "燕家堡 · 旧局",
    "kicker": "人物互聊 · 旧局",
    "participants": [
      "legend-wangchan",
      "legend-hanli",
      "legend-dong-xuaner",
      "legend-yanruyan"
    ],
    "participantNames": [
      "王蝉",
      "韩立",
      "董萱儿",
      "燕如嫣"
    ],
    "evidence": "原著明文事件 / 二创对白",
    "sourceNote": "王蝉追查“厉飞雨”化名、燕家堡血灵大阵、董萱儿被王蝉挟持，均为可核查的燕家堡线；具体对白为二创。",
    "messages": [
      {
        "id": "thread-yanjiabao-s1",
        "legendId": "legend-wangchan",
        "name": "王蝉",
        "text": "厉飞雨。这个名字，我记了两百年。",
        "replyTo": null
      },
      {
        "id": "thread-yanjiabao-s2",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "我从未说过，那是我的真名。",
        "replyTo": {
          "id": "thread-yanjiabao-s1",
          "name": "王蝉",
          "text": "厉飞雨。这个名字，我记了两百年。"
        }
      },
      {
        "id": "thread-yanjiabao-s3",
        "legendId": "legend-wangchan",
        "name": "王蝉",
        "text": "可你骗了我两百年。",
        "replyTo": {
          "id": "thread-yanjiabao-s2",
          "name": "韩立",
          "text": "我从未说过，那是我的真名。"
        }
      },
      {
        "id": "thread-yanjiabao-s4",
        "legendId": "legend-dong-xuaner",
        "name": "董萱儿",
        "text": "王少主，你追的哪里是他，是你自己那口气。",
        "replyTo": {
          "id": "thread-yanjiabao-s3",
          "name": "王蝉",
          "text": "可你骗了我两百年。"
        }
      },
      {
        "id": "thread-yanjiabao-s5",
        "legendId": "legend-yanruyan",
        "name": "燕如嫣",
        "text": "燕家堡的事，也该有个了结了。",
        "replyTo": null
      },
      {
        "id": "thread-yanjiabao-s6",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "了结不了。死的人，不会因为一句了结就回来。",
        "replyTo": null
      }
    ]
  },
  "thread-jiyin": {
    "id": "thread-jiyin",
    "order": 7,
    "title": "极阴岛 · 弑师",
    "kicker": "人物互聊 · 师承",
    "participants": [
      "legend-xuangu-shangren",
      "legend-ji-yin",
      "legend-hanli"
    ],
    "participantNames": [
      "玄骨上人",
      "极阴",
      "韩立"
    ],
    "evidence": "原著明文关系 / 二创对白",
    "sourceNote": "玄骨上人为极阴岛创派祖师，极阴弑师夺经；韩立在虚天殿与二人都有因果。具体对白为二创。",
    "messages": [
      {
        "id": "thread-jiyin-s1",
        "legendId": "legend-xuangu-shangren",
        "name": "玄骨上人",
        "text": "极阴，我教你的第一课，是不要相信任何人。",
        "replyTo": null
      },
      {
        "id": "thread-jiyin-s2",
        "legendId": "legend-ji-yin",
        "name": "极阴",
        "text": "弟子记得。所以弟子先动手了。",
        "replyTo": {
          "id": "thread-jiyin-s1",
          "name": "玄骨上人",
          "text": "极阴，我教你的第一课，是不要相信任何人。"
        }
      },
      {
        "id": "thread-jiyin-s3",
        "legendId": "legend-xuangu-shangren",
        "name": "玄骨上人",
        "text": "好。好一个记得。",
        "replyTo": {
          "id": "thread-jiyin-s2",
          "name": "极阴",
          "text": "弟子记得。所以弟子先动手了。"
        }
      },
      {
        "id": "thread-jiyin-s4",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "你们师徒的账，最后算到了我头上。",
        "replyTo": null
      },
      {
        "id": "thread-jiyin-s5",
        "legendId": "legend-ji-yin",
        "name": "极阴",
        "text": "韩立，你也别得意。你身上的东西，迟早也有人惦记。",
        "replyTo": {
          "id": "thread-jiyin-s4",
          "name": "韩立",
          "text": "你们师徒的账，最后算到了我头上。"
        }
      }
    ]
  },
  "thread-luoyun": {
    "id": "thread-luoyun",
    "order": 8,
    "title": "落云宗 · 一盏灯",
    "kicker": "人物互聊 · 归处",
    "participants": [
      "legend-nangong",
      "legend-hanli"
    ],
    "participantNames": [
      "南宫婉",
      "韩立"
    ],
    "evidence": "原著明文关系 / 二创对白",
    "sourceNote": "南宫婉为韩立唯一正式道侣；韩立偷渡灵界前曾将三焰扇留给她。具体对白为二创。",
    "messages": [
      {
        "id": "thread-luoyun-s1",
        "legendId": "legend-nangong",
        "name": "南宫婉",
        "text": "你把三焰扇留给我的时候，说会回来。",
        "replyTo": null
      },
      {
        "id": "thread-luoyun-s2",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "我说过的话，后来都算数。",
        "replyTo": {
          "id": "thread-luoyun-s1",
          "name": "南宫婉",
          "text": "你把三焰扇留给我的时候，说会回来。"
        }
      },
      {
        "id": "thread-luoyun-s3",
        "legendId": "legend-nangong",
        "name": "南宫婉",
        "text": "那盏灯，我一直没熄。",
        "replyTo": {
          "id": "thread-luoyun-s2",
          "name": "韩立",
          "text": "我说过的话，后来都算数。"
        }
      },
      {
        "id": "thread-luoyun-s4",
        "legendId": "legend-hanli",
        "name": "韩立",
        "text": "婉儿，这一次，换我等你。",
        "replyTo": {
          "id": "thread-luoyun-s3",
          "name": "南宫婉",
          "text": "那盏灯，我一直没熄。"
        }
      }
    ]
  }
};
  XD.HALL_THREAD_BY_LEGEND = {
  "legend-hanli": "thread-qixuanmen",
  "legend-lifeiyu": "thread-qixuanmen",
  "legend-zhang-tie": "thread-qixuanmen",
  "legend-mo-dafu": "thread-qixuanmen",
  "legend-mo-caihuan": "thread-qixuanmen",
  "legend-li-huayuan": "thread-huangfenggu",
  "legend-hong-fu": "thread-huangfenggu",
  "legend-chen-qiaoqian": "thread-huangfenggu",
  "legend-dong-xuaner": "thread-huangfenggu",
  "legend-ziling": "thread-luanxinghai",
  "legend-yuan-yao": "thread-luanxinghai",
  "legend-qing-yi": "thread-luanxinghai",
  "legend-wen-qing": "thread-xinggong",
  "legend-liudao": "thread-xinggong",
  "legend-ling-xiaofeng": "thread-xinggong",
  "legend-lingyuling": "thread-xinggong",
  "legend-jin-kui": "thread-xinggong",
  "legend-xiangzhili": "thread-huashen",
  "legend-feng-laoguai": "thread-huashen",
  "legend-hu-qinglei": "thread-huashen",
  "legend-wangchan": "thread-yanjiabao",
  "legend-yanruyan": "thread-yanjiabao",
  "legend-xuangu-shangren": "thread-jiyin",
  "legend-ji-yin": "thread-jiyin",
  "legend-nangong": "thread-luoyun"
};
})();
